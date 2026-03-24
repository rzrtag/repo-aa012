# PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Project:** Imagine Factory Architecture Rebuild
**Assignee:** Antigravity (Execution Agent)
**Role:** AI Systems Architect Blueprint

---

## SYSTEM PHILOSOPHY & PRIMARY DIRECTIVE
This system operates within a strict **Facility** monorepo architecture. The primary directive is definitive separation of tools (infrastructure) from payloads (project data). 

**Agent Antigravity:** You are to execute the following architectural blueprint to migrate the legacy React/Remotion video engine and Everything Claude Code (ECC) hooks into the new Tri-Drive system. You must adhere strictly to these instructions without deviating or executing unprompted code modifications.

---

## Phase 1: Initialization & Scaffolding

Your first objective is to scaffold the new video rendering environment within the designated codebase hub. 

**Target Path:** `C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\render_engine\`

### Execution Commands
Run the following CLI commands to establish the base React/Remotion environment:

```bash
# 1. Navigate to the core workspace
cd C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\

# 2. Create the strict lowercase render_engine directory
mkdir render_engine
cd render_engine

# 3. Initialize the package environment and install strictly required legacy dependencies
npm init -y
npm install remotion @remotion/cli maplibre-gl pmtiles react react-dom
```

### Architectural Constraints & Conventions
*   **Strict Naming Conventions:** All files and directories must adhere strictly to lowercase naming conventions. 
*   **Immutability (Open-Claw Protocol):** You must never autonomously merge engine code or modify workspace files without staging for local BitNet review and receiving explicit human approval via the Open-Claw protocol.
*   **Hardware Baseline:** The environment targets a single 8GB Quadro P4000 GPU. Optimization must remain paramount.

---

## Phase 2: Porting the ECC Hooks

You will migrate the legacy automation, security, and tracking scripts into the designated hooks directory.

**Target Path:** `C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\ecc_hooks\`

### Blueprint Instructions
1.  **Security Guardrails:** Recreate the pre-tool and pre-prompt guardrails. 
    *   Extract the secret-detection logic (e.g., `before-submit-prompt.js`) that blocks the exposure of API keys, AWS keys, and private keys.
    *   Port the `insaits-security-monitor.py` wrapper to maintain real-time local monitoring for prompt injection and hallucination indicators.
2.  **Cost-Tracking:** Recreate the session usage metrics appended to `cost-tracker.js` to ensure token inputs and outputs are accurately logged and blended rates are correctly calculated. 
3.  **Agent Definitions:** Port the specialized subagent markdown configurations (e.g., `security-reviewer.md`) into the ECC hooks infrastructure, ensuring they align with the new workspace pathways.

*Note: All offloaded heavy processing for high-volume research and code reviews must be bound to the local 100B BitNet models to preserve API limits.*

---

## Phase 3: Porting the Video Engine

You will extract the highly optimized geospatial rendering logic and interface components from the legacy codebase and wire them into the new `render_engine` codebase.

**Target Path:** `C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\render_engine\`

### Blueprint Instructions
1.  **Core Synchronization Logic:**
    *   Extract the `MapEngine.tsx` logic utilizing `delayRender` and `continueRender` from the legacy source.
    *   Ensure the WebGPU canvas logic is wired to strictly adhere to the **5ms synchronized frame-clearing protocol** due to our VRAM limitations. 
2.  **Camera Hooks:** Port the `useCameraFloat.ts` hook and ensure the MapLibre bounding box calculations (`[latMin, lonMin, latMax, lonMax]`) are flawlessly synced with Remotion's frame progression.
3.  **UI Overlays:** Port the HUD components from `UI_Overlay.tsx` (e.g., telemetry status codes and timeline labels) and map them to Remotion's `useCurrentFrame` animations.
4.  **Payload Ingestion (The Switchboard Protocol):** 
    *   The engine must **never** hardcode project paths. 
    *   Before executing file reads, the engine must ingest `C:\Projects\agent_workspace\facility\workspaces\_imagine-factory\active_mission.env` to read the `current_project` variable.
    *   Wire the engine to dynamically target `C:\Projects\agent_workspace\facility\projects\<CURRENT_PROJECT>\scene_index.json` as its primary payload source.

---

## Phase 4: The Fatal Traps (Negative Constraints)

**WARNING:** Execution of the following anti-patterns will result in immediate WebGPU context crashes or system corruption. **You must strictly avoid the following:**

1.  **MapLibre Sky Layer Hallucination:** Do not attempt to inject a 3D 'sky' layer into the MapLibre configuration. It is unsupported and will instantly crash the WebGPU context. Write zero code for a sky layer.
2.  **Remotion Composition IDs:** You must keep composition IDs strictly synced between the React components and the Remotion render configurations. Divergence will break the build.
3.  **Cross-Contamination:** Never save raw scraped research text, media, or project-specific JSONs into the `workspaces/` codebase. The `_imagine-factory` workspace must remain completely clean of project data. All payload logic and project research stays strictly routed to `projects/`.
