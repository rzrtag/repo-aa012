import os

def archive_directory(root_dir, output_file):
    EXCLUDE_DIRS = {
        'node_modules', '.git', '.remotion', '.cache', 'dist', 'build', 
        'assets', 'media', 'public'
    }
    EXCLUDE_EXTENSIONS = {
        '.png', '.jpg', '.jpeg', '.gif', '.mp4', '.mov', '.webm', 
        '.pmtiles', '.wav', '.mp3', '.zip', '.tar', '.gz', '.ico', '.svg', '.json', '.env'
    }
    
    with open(output_file, 'w', encoding='utf-8') as outfile:
        # Walk through the directory tree
        for dirpath, dirnames, filenames in os.walk(root_dir):
            # Modify dirnames in-place to skip excluded directories
            dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
            
            for filename in filenames:
                file_ext = os.path.splitext(filename)[1].lower()
                if file_ext in EXCLUDE_EXTENSIONS or '.env' in filename or filename == 'render_log.txt' or filename == 'factory_engine_v1.txt':
                    continue
                    
                filepath = os.path.join(dirpath, filename)
                rel_path = os.path.relpath(filepath, root_dir)
                
                # Exclude package-lock due to size
                if filename == 'package-lock.json':
                    continue
                
                try:
                    with open(filepath, 'r', encoding='utf-8') as infile:
                        content = infile.read()
                        
                    outfile.write(f"={rel_path}=\n")
                    outfile.write(content)
                    outfile.write("\n\n")
                except Exception as e:
                    # Silently skip binary files or unreadable encodings
                    pass

if __name__ == "__main__":
    archive_directory(r"C:\Projects\agent_workspace\facility\workspaces\_imagine-factory", r"C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\factory_engine_v1.txt")
