import { Composition, Series, Audio } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { MapEngine } from './components/MapEngine';
import { UI_Overlay } from './components/UI_Overlay';
import { CURRENT_PROJECT, MASTER_AUDIO_PATH } from './active_project';

const FPS = 60;
const currentProject = CURRENT_PROJECT;

// Switchboard Protocol: Dynamically target the active project scene_index.json
const sceneIndex = require(`../../../../projects/${currentProject}/outputs/scene_index.json`);
const bookmarks = sceneIndex.bookmarks;

const DocumentaryScene: React.FC<{ bookmark: typeof bookmarks[0] }> = ({ bookmark }) => {
  const durationFrames = Math.floor((bookmark.duration_ms / 1000) * FPS);
  const audioSrc = require(`../../../../projects/${currentProject}/outputs/audio/${bookmark.bookmark_id}.wav`);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#000' }}>
      <MapEngine
        duration={durationFrames}
        geospatial={bookmark.geospatial}
      />

      <UI_Overlay telemetry={bookmark.interface_telemetry} />

      <Audio src={audioSrc} volume={1} />
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WorldViewTest"
        component={({ durationInFrames }) => (
          <Series>
            {bookmarks.map((bookmark: any) => (
              <Series.Sequence
                key={bookmark.bookmark_id}
                durationInFrames={Math.floor((bookmark.duration_ms / 1000) * FPS)}
              >
                <DocumentaryScene bookmark={bookmark} />
              </Series.Sequence>
            ))}
          </Series>
        )}
        calculateMetadata={async () => {
          // 🛰️ AUDIO SYNC: CALCULATE TOTAL SHOWTIME DYNAMICALLY
          const masterPath = MASTER_AUDIO_PATH;
          let actualDurationMs = bookmarks.reduce((sum: number, b: any) => sum + b.duration_ms, 0);

          try {
            const audioDuration = await getAudioDurationInSeconds(masterPath);
            console.log(`[SYNC] Master Audio Duration: ${audioDuration}s`);
          } catch (e) {
            console.warn("[SYNC] Master audio not found for duration check, falling back to JSON.");
          }

          return {
            durationInFrames: Math.floor((actualDurationMs / 1000) * FPS),
            fps: FPS,
            width: 3840,
            height: 2160,
          };
        }}
      />
    </>
  );
};
