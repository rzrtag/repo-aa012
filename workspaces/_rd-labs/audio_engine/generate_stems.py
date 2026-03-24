import os
import subprocess
import json

def main():
    output_dir = "outputs"
    os.makedirs(output_dir, exist_ok=True)
    
    reference_wav = "reference_voice.wav"
    if not os.path.exists(reference_wav):
        print(f"ERROR: '{reference_wav}' not found.")
        print("Please place a clear, 3-10 second vocal sample in the root directory before running.")
        return
        
    reference_txt_path = "reference_text.txt"
    if not os.path.exists(reference_txt_path):
        print(f"ERROR: '{reference_txt_path}' not found.")
        return
        
    with open(reference_txt_path, "r", encoding="utf-8") as f:
        ref_text_string = f.read().strip()

    # Using the payload specified by the directive
    payload = [
        {"id": "scene_01", "text": "On September 2nd in the Caribbean Sea, a US military drone found what it was looking for."},
        {"id": "scene_02", "text": "Donald Trump claimed that dozens of people killed by these strikes worked for drug cartels."}
    ]

    print("Initializing F5-TTS zero-shot sequence...")
    print("Executing as isolated subprocesses to guarantee 100% VRAM release after each stem.")

    for scene in payload:
        scene_id = scene["id"]
        text = scene["text"]
        out_path = os.path.join(output_dir, f"{scene_id}.wav")
        
        print(f"\n--- Synthesizing stem: {scene_id} ---")
        
        # We leverage the f5-tts_infer CLI. This ensures that the massive DiT models
        # are loaded, executed, and entirely purged from the CUDA cache when the 
        # subprocess terminates, explicitly honoring the strict 8GB VRAM constraint.
        cmd = [
            "f5-tts_infer-cli.exe",
            "--model", "F5TTS_Base",
            "--ref_audio", reference_wav,
            "--ref_text", ref_text_string,
            "--gen_text", text,
            "--output_dir", output_dir,
            "--output_file", f"{scene_id}.wav"
        ]
        
        try:
            subprocess.run(cmd, check=True)
            print(f"Success: {out_path}")
        except subprocess.CalledProcessError as e:
            print(f"Failed synthesising {scene_id}: {e}")
            
    print("\nProcessing complete. All subprocesses dead. VRAM natively cleared. GPU fully released.")

if __name__ == "__main__":
    main()
