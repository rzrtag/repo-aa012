import os

def archive_v1():
    root_dir = r"C:\Projects\agent_workspace\facility\workspaces\_imagine-factory"
    output_path = os.path.join(root_dir, "factory_engine_v1.txt")
    
    # Target directories
    targets = ["render_engine", "ecc_hooks"]
    
    # Inclusions
    allowed_exts = {".ts", ".tsx", ".js", ".py", ".json", ".html", ".md", ".css"}
    
    # Exclusions
    exclude_dirs = {"node_modules", ".remotion", ".git", ".cache", "dist", "build", "out"}
    exclude_files = {"package-lock.json", "factory_engine_v1.txt", "factory_engine_latest.txt"}
    
    print(f"Starting code archival to {output_path}...")
    
    with open(output_path, "w", encoding="utf-8") as out_f:
        for target in targets:
            target_path = os.path.join(root_dir, target)
            if not os.path.exists(target_path):
                print(f"Warning: {target_path} not found.")
                continue
                
            for root, dirs, files in os.walk(target_path):
                # Filter directories
                dirs[:] = [d for d in dirs if d not in exclude_dirs]
                
                for file in files:
                    if file in exclude_files or ".env" in file:
                        continue
                        
                    ext = os.path.splitext(file)[1].lower()
                    if ext not in allowed_exts:
                        continue
                        
                    file_path = os.path.join(root, file)
                    rel_path = os.path.relpath(file_path, root_dir)
                    
                    try:
                        with open(file_path, "r", encoding="utf-8") as f:
                            content = f.read()
                            
                        out_f.write("==================================================================\n")
                        out_f.write(f"FILE PATH: {rel_path}\n")
                        out_f.write("==================================================================\n")
                        out_f.write(content)
                        out_f.write("\n\n")
                        print(f"Archived: {rel_path}")
                    except Exception as e:
                        print(f"Error reading {rel_path}: {e}")

    print("Archival Complete.")

if __name__ == "__main__":
    archive_v1()
