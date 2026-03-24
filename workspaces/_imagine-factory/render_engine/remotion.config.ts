import { Config } from '@remotion/cli/config';
import fs from 'fs';
import path from 'path';

// Switchboard Protocol: Ingest active_mission.env and generate static payload reference
const envPath = path.resolve(process.cwd(), '../active_mission.env');
let currentProject = 'none';
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/current_project=(.+)/);
  if (match) {
    currentProject = match[1].trim();
  }
}

// Write strictly to the src folder so React can evaluate it reliably in the browser
const masterAudioPath = path.resolve(process.cwd(), `../../projects/${currentProject}/inputs/audio/master.wav`);
fs.writeFileSync(path.resolve(process.cwd(), 'src/active_project.ts'), `export const CURRENT_PROJECT = "${currentProject}";\nexport const MASTER_AUDIO_PATH = ${JSON.stringify(masterAudioPath)};\n`);

// Force Chromium to use hardware acceleration via ANGLE
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(1);
Config.setLevel('verbose');

// Optimization for 4K 3D Renders: Concurrency 1 prevents VRAM OOM
Config.setConcurrency(1);

// Set output logging to verbose for debugging hardware fallback
Config.setLevel('verbose');
