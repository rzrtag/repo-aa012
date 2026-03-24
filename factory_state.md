IMAGINE FACTORY: CURRENT STATE & ARCHITECTURE
The Objective
The Imagine Factory is an offline, zero-cost, agentic pipeline designed to produce high-IQ, forensic-style video documentaries for YouTube. It programmatically generates cinematic geospatial intelligence videos (via Remotion/MapLibre) perfectly synced to local, zero-shot AI cloned narration (via F5-TTS).

The Hardware Constraints
The entire pipeline is strictly architected to run sequentially on an 8GB NVIDIA Quadro P4000. Visual and audio generation must never run concurrently.

Monorepo Architecture (/facility)
The workspace is strictly divided to prevent dependency conflicts and protect the production engine from R&D sandboxes.

1. The Production Engine (workspaces/_imagine-factory/)

Core: A React/Remotion timeline driving a headless WebGPU MapLibre canvas.

Sync Logic: Utilizes a custom 5ms synchronized frame-clearing protocol to prevent VRAM overflow.

Scout Mode: A decoupled, interactive Vite React app (npm run scout) featuring a Shadcn "Tron" HUD. Used manually to fly over the 3D map, find exact camera coordinates, and copy them to the clipboard as JSON.

2. The Audio Engine (workspaces/_rd-labs/audio_engine/)

Core: A standalone Python 3.12 virtual environment running F5-TTS (a flow-matching DiT model).

Execution: Reads JSON text arrays and spawns independent subprocesses to clone a reference voice (zero-shot) and generate .wav stems.

VRAM Management: Kills the subprocess after each stem to instantly return 100% of the CUDA cache to the OS.

3. The Payloads (projects/<project_name>/)

External folders containing the raw scripts, generated .wav stems, and the master scene_index.json blueprint.

Switchboard Protocol: The active_mission.env file dynamically maps the render engine to the specific project folder without hardcoding paths.

Next Immediate Steps in Pipeline
Feed the raw script (e.g., narration.md from Trump's case for striking Venezuela) into the local LLM supervisor to automatically parse it into the strict scene_index.json format.

Route the JSON text arrays through the F5-TTS audio engine to generate the separated .wav stems.

Use Scout Mode to extract the map coordinates and populate the JSON bounding_box data.

Execute the final Remotion render.