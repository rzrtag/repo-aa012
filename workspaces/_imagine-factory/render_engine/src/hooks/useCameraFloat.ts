import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';

interface CameraFloatOptions {
  map: maplibregl.Map | null;
  center: [number, number];
  buffer?: number;
  smoothing?: number;
}

export const useCameraFloat = ({ map, center, buffer = 50, smoothing = 0.1 }: CameraFloatOptions) => {
  const pitchRef = useRef(0);
  const altitudeRef = useRef(0);

  useEffect(() => {
    if (!map) return;

    const updateCamera = () => {
      // 1. Get Terrain Elevation at Center
      // MapLibre queryTerrainElevation returns meters
      const terrainHeight = map.queryTerrainElevation(center) || 0;

      // 2. Get Current Camera State
      const freeCamera = (map as any).getFreeCameraOptions();
      const currentAltitude = freeCamera.position.z || 0;

      // 3. Antigravity Logic: Prevent Clipping
      // Target altitude is terrain + buffer (scaled for zoom)
      const targetAltitude = terrainHeight + buffer;

      if (currentAltitude < targetAltitude) {
        // PID-lite: Proportional kick-in
        const diff = targetAltitude - currentAltitude;
        altitudeRef.current += diff * smoothing;

        freeCamera.position.z = altitudeRef.current;

        // Adjust Pitch to look "down" less if we are low
        const targetPitch = Math.max(0, map.getPitch() - (diff * 0.1));
        pitchRef.current += (targetPitch - pitchRef.current) * smoothing;

        (map as any).setFreeCameraOptions(freeCamera);
        map.setPitch(pitchRef.current);
      }
    };

    map.on('render', updateCamera);
    return () => {
      map.off('render', updateCamera);
    };
  }, [map, center, buffer, smoothing]);
};
