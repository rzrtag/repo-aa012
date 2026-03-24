The Antigravity "Scene Index" Prompt
Copy and paste this directly to your agent:

Role: You are the Lead AI Orchestrator for the "WorldView" cinematic spatial engine.

Task: Read the master documentary script (/projects/prototype_aok/inputs/aok-tts.md) and the provided audio assets (Audio 1-4.wav). You must analyze the narrative beats and generate a strictly formatted scene_index.json file.

The Paradigm: WorldView is a deterministic, offline-rendered visualization tool. This JSON file acts as the master timeline that drives both the 3D MapLibre camera and the minimalist, cyberpunk UI (inspired by skeletonized horological instruments).

Instructions for JSON Generation:

Map the Narrative: Break the .md script down into logical visual "Bookmarks" (scenes).

Audio Sync: Determine the exact millisecond timestamp_start for each bookmark to sync with the pacing of the narrative and assign the correct Audio 1-4.wav stem to the bgm_stem_id.

Minimalist UI Data: The interface uses a highly sophisticated, mechanical aesthetic. All text strings generated for the UI (ui_label, threat_level) must be extremely brief, abbreviated, and clinical (e.g., [ BRK_01: CARACAS_GRID ]). Do not write long sentences for the UI.

Geospatial Anchors: Provide realistic, accurate bounding_box coordinates (Longitude/Latitude) for the locations mentioned in the script.

Required JSON Schema Output:
Output an array of bookmark objects strictly adhering to this schema:

JSON

{
  "bookmarks": [
    {
      "bookmark_id": "string (e.g., aok_01)",
      "timestamp_start_ms": "integer",
      "duration_ms": "integer",
      "geospatial": {
        "bounding_box": ["float", "float", "float", "float"],
        "camera_pitch": "integer",
        "camera_bearing": "integer"
      },
      "interface_telemetry": {
        "timeline_label": "string (Ultra-short, e.g., TGT_LOCK)",
        "status_code": "string (e.g., ACTIVE, CRITICAL)",
        "display_metrics": ["string"] 
      },
      "audio_sync": {
        "vo_text_reference": "string (Snippet of the .md script)",
        "bgm_stem_id": "string (e.g., Audio 1.wav)"
      }
    }
  ]
}
Execute this analysis and output the raw JSON.
