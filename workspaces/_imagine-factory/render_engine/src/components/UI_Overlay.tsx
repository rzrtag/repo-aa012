import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';

interface UIProps {
  telemetry: {
    timeline_label: string;
    status_code: string;
    display_metrics: string[];
  };
}

export const UI_Overlay: React.FC<UIProps> = ({ telemetry }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const triggerFrame = 60;

  const slideIn = spring({
    frame: frame - triggerFrame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.8 },
  });

  const translateX = interpolate(slideIn, [0, 1], [1500, 0]);
  const pulse = Math.sin(frame / 10) * 0.5 + 0.5;

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
      pointerEvents: 'none', fontFamily: 'monospace', color: '#00ffcc',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: '80px', boxSizing: 'border-box',
    }}>
      {/* Top HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '56px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#ff003c', opacity: pulse, borderRadius: '50%' }} />
          <span>REC // {telemetry.timeline_label} // SECURE</span>
        </div>
        <span>STATUS: {telemetry.status_code}</span>
      </div>

      {/* Target Dossier Injection */}
      <div style={{
        position: 'absolute', right: '80px', top: '15%',
        width: '1100px', height: 'auto',
        backgroundColor: 'rgba(10, 10, 10, 0.85)',
        border: '4px solid #00ffcc', borderLeft: '16px solid #00ffcc',
        backdropFilter: 'blur(20px)', transform: `translateX(${translateX}px)`,
        padding: '60px', display: 'flex', flexDirection: 'column', gap: '40px'
      }}>
        <h2 style={{ margin: 0, borderBottom: '2px solid #333', paddingBottom: '20px', fontSize: '64px' }}>
          {telemetry.display_metrics[0] || "TARGET_ACQUIRED"}
        </h2>

        <Img src={staticFile('dossier.png')} style={{ width: '100%', height: 'auto', border: '2px solid #333' }} />

        <p style={{ margin: 0, fontSize: '42px', lineHeight: '1.5', color: '#aaa' }}>
          {telemetry.display_metrics.map((metric, i) => (
            <React.Fragment key={i}>
              {metric}<br />
            </React.Fragment>
          ))}
        </p>
      </div>

      {/* Bottom HUD */}
      <div style={{ fontSize: '48px', opacity: 0.7 }}>
        <p>WORLDVIEW ENGINE v1.5.0 // SPATIAL INTELLIGENCE OVERLAY</p>
      </div>
    </div>
  );
};
