import os
import zipfile
import datetime

# Configuration
WORKSPACE_ROOT = r"C:\Projects\agent_workspace\facility\workspaces\_imagine-factory"
OUTPUT_TXT = os.path.join(WORKSPACE_ROOT, "factory_engine_v1.txt")
OUTPUT_ZIP = os.path.join(WORKSPACE_ROOT, f"factory_engine_backup_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.zip")

# Strict Exclusions
EXCLUDE_DIRS = {'node_modules', '.git', '.remotion', 'dist', 'build', '.cache', 'out', '__pycache__'}
EXCLUDE_EXTS = {'.mp4', '.png', '.jpg', '.zip', '.pmtiles', '.wav', '.aac', '.env'}
MAX_FILE_SIZE = 500 * 1024  # 500 KB limit for text ingestion

def is_allowed(file_path, file_name):
    # Check extension
    if any(file_name.lower().endswith(ext) for ext in EXCLUDE_EXTS):
        return False
    # Check size
    try:
        if os.path.getsize(file_path) > MAX_FILE_SIZE:
            return False
    except OSError:
        return False
    return True

def create_snapshot():
    print("Initializing Engine Snapshot...")
    
    with open(OUTPUT_TXT, 'w', encoding='utf-8') as txt_out, zipfile.ZipFile(OUTPUT_ZIP, 'w', zipfile.ZIP_DEFLATED) as zip_out:
        
        for root, dirs, files in os.walk(WORKSPACE_ROOT):
            # Mutate dirs in-place to skip excluded directories entirely
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
            
            for file in files:
                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, WORKSPACE_ROOT)
                
                # We do not want to backup the zip or txt we are actively creating
                if file_path == OUTPUT_TXT or file_path == OUTPUT_ZIP:
                    continue

                if is_allowed(file_path, file):
                    # 1. Add to ZIP
                    zip_out.write(file_path, rel_path)
                    
                    # 2. Add to TXT for NotebookLM
                    txt_out.write(f"\n\n==================================================================\n")
                    txt_out.write(f"FILE PATH: {rel_path}\n")
                    txt_out.write(f"==================================================================\n\n")
                    
                    try:
                        with open(file_path, 'r', encoding='utf-8') as f:
                            txt_out.write(f.read())
                    except UnicodeDecodeError:
                        txt_out.write("[Binary or unreadable file skipped]\n")

    print(f"[OK] NotebookLM payload updated: {OUTPUT_TXT}")
    print(f"[OK] Codebase Zip archived: {OUTPUT_ZIP}")

if __name__ == "__main__":
    create_snapshot()