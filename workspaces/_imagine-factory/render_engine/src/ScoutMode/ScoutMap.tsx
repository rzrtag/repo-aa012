import React, { useRef, useEffect, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export function ScoutMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  const [coords, setCoords] = useState({
    lat: 40.7128,
    lng: -74.006,
    zoom: 15.5,
    pitch: 60,
    bearing: -25,
  });

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
          },
        },
        layers: [
          {
            id: 'osm',
            type: 'raster',
            source: 'osm',
            minzoom: 0,
            maxzoom: 19,
          },
        ],
      },
      center: [coords.lng, coords.lat],
      zoom: coords.zoom,
      pitch: coords.pitch,
      bearing: coords.bearing,
      antialias: true,
    });

    const updateCoords = () => {
      if (!map.current) return;
      setCoords({
        lat: map.current.getCenter().lat,
        lng: map.current.getCenter().lng,
        zoom: map.current.getZoom(),
        pitch: map.current.getPitch(),
        bearing: map.current.getBearing(),
      });
    };

    map.current.on('move', updateCoords);
    map.current.on('zoom', updateCoords);
    map.current.on('pitch', updateCoords);
    map.current.on('rotate', updateCoords);

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  const copyCoordinates = () => {
    const jsonStr = JSON.stringify(
      {
        lat: Number(coords.lat.toFixed(6)),
        lng: Number(coords.lng.toFixed(6)),
        zoom: Number(coords.zoom.toFixed(1)),
        pitch: Number(coords.pitch.toFixed(0)),
        bearing: Number(coords.bearing.toFixed(0)),
      },
      null,
      2
    );
    navigator.clipboard.writeText(jsonStr);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-background">
      {/* MAPLIBRE CANVAS */}
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />

      {/* THE GRID HUD OVERLAY */}
      <div className="absolute top-6 left-6 z-50 pointer-events-none">
        <Card className="w-80 border-primary/50 shadow-[0_0_15px_rgba(0,243,255,0.15)] bg-background/80 backdrop-blur-md">
          <CardHeader className="pb-3 border-b border-border/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold tracking-widest text-primary font-mono uppercase">
                Scout Interface
              </CardTitle>
              <Badge variant="outline" className="border-primary text-primary shadow-[0_0_10px_rgba(0,243,255,0.2)]">
                ACTIVE
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="space-y-2 font-mono text-xs text-muted-foreground">
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest opacity-70">Latitude</span>
                <span className="text-foreground tracking-wider">{coords.lat.toFixed(6)}</span>
              </div>
              <Separator className="bg-border/30" />
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest opacity-70">Longitude</span>
                <span className="text-foreground tracking-wider">{coords.lng.toFixed(6)}</span>
              </div>
              <Separator className="bg-border/30" />
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest opacity-70">Zoom</span>
                <span className="text-foreground tracking-wider">{coords.zoom.toFixed(2)}</span>
              </div>
              <Separator className="bg-border/30" />
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest opacity-70">Pitch</span>
                <span className="text-foreground tracking-wider">{coords.pitch.toFixed(1)}&deg;</span>
              </div>
              <Separator className="bg-border/30" />
              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest opacity-70">Bearing</span>
                <span className="text-foreground tracking-wider">{coords.bearing.toFixed(1)}&deg;</span>
              </div>
            </div>

            <div className="pt-2 pointer-events-auto">
              <Button
                onClick={copyCoordinates}
                className="w-full uppercase font-mono tracking-widest bg-primary/20 hover:bg-primary text-primary hover:text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.8)] border border-primary/50 transition-all duration-300"
              >
                Copy Coordinates
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
