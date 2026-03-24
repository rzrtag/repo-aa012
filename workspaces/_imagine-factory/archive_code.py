import os
import sys

def archive_files():
    root_dir = r"C:\Projects\agent_workspace\facility\workspaces\_imagine-factory"
    target_dirs = ["render_engine", "ecc_hooks"]
    output_file = os.path.join(root_dir, "factory_engine_v1.txt")
    
    extensions = {".ts", ".tsx", ".js", ".py", ".json"}
    exclusions = {"node_modules", ".remotion", ".git", ".cache", "dist", "build"}
    
    with open(output_file, "w", encoding="utf-8") as out_f:
        for t_dir in target_dirs:
            abs_dir = os.path.join(root_dir, t_dir)
            if not os.path.exists(abs_dir):
                continue
            for root, dirs, files in os.walk(abs_dir):
                # Apply exclusions
                dirs[:] = [d for d in dirs if d not in exclusions]
                
                for file in files:
                    ext = os.path.splitext(file)[1].lower()
                    if ext not in extensions:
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
                    except Exception as e:
                        out_f.write(f"Error reading {rel_path}: {e}\n\n")

if __name__ == "__main__":
    archive_files()
