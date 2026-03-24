import os

def generate_monorepo_snapshot():
    workspace_root = r"C:\projects\Agent_Workspace\facility"
    output_file = os.path.join(workspace_root, "facility_codebase_latest.txt")
    
    # Strictly ignore directories
    exclusions = {
        "node_modules", ".git", ".remotion", "dist", "build", 
        ".cache", "out", "__pycache__", "venv"
    }
    
    # Ignore media/binary extensions
    ignored_extensions = {
        ".mp4", ".png", ".jpg", ".pmtiles", ".wav", ".aac", ".zip"
    }
    
    max_size_bytes = 500 * 1024  # 500KB
    
    print(f"Starting snapshot of: {workspace_root}")
    print("Excluding: node_modules, .git, .remotion, dist, build, .cache, out, __pycache__, venv, and .env files.")
    
    with open(output_file, "w", encoding="utf-8") as outfile:
        for root, dirs, files in os.walk(workspace_root):
            # Apply directory exclusions in-place to prevent walking them
            dirs[:] = [d for d in dirs if d not in exclusions]
            
            for file in files:
                # Ignore .env files
                if file.startswith(".env"):
                    continue
                    
                # Ignore specified media/binary extensions
                ext = os.path.splitext(file)[1].lower()
                if ext in ignored_extensions:
                    continue
                
                # Check file size Limit
                file_path = os.path.join(root, file)
                try:
                    if os.path.getsize(file_path) > max_size_bytes:
                        continue
                except OSError:
                    continue
                
                # Retrieve relative path for header formatting
                rel_path = os.path.relpath(file_path, workspace_root)
                # Normalize slashes for consistency if needed, though relpath provides OS standard
                rel_path = rel_path.replace("\\", "/")
                
                # Write file content if readable
                try:
                    with open(file_path, "r", encoding="utf-8") as infile:
                        content = infile.read()
                except UnicodeDecodeError:
                    # Skip files that are not readable as standard utf-8 
                    continue
                except Exception:
                    continue
                    
                header = f"\n{'=' * 66}\nFILE PATH: {rel_path}\n{'=' * 66}\n\n"
                outfile.write(header)
                outfile.write(content)
                outfile.write("\n")
                
    print(f"Snapshot compiled successfully to: {output_file}")

if __name__ == "__main__":
    generate_monorepo_snapshot()
