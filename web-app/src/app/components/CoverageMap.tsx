import { useEffect, useRef } from 'react';
import L from 'leaflet';

interface CoverageMapProps {
  latitude: number;
  longitude: number;
  coverageZones?: Array<{
    lat: number;
    lng: number;
    radius: number;
    type: 'fiber' | '5g';
    quality: 'excellent' | 'good' | 'moderate';
  }>;
}

export default function CoverageMap({ latitude, longitude, coverageZones = [] }: CoverageMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([latitude, longitude], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const icon = L.icon({
      iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDOC4xMyAyIDUgNS4xMyA1IDljMCA1LjI1IDcgMTMgNyAxM3M3LTcuNzUgNy0xM2MwLTMuODctMy4xMy03LTctN3ptMCA5LjVjLTEuMzggMC0yLjUtMS4xMi0yLjUtMi41czEuMTItMi41IDIuNS0yLjUgMi41IDEuMTIgMi41IDIuNS0xLjEyIDIuNS0yLjUgMi41eiIgZmlsbD0iIzM4NzNmZiIvPgo8L3N2Zz4=',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    L.marker([latitude, longitude], { icon }).addTo(map);

    coverageZones.forEach(zone => {
      const color = zone.quality === 'excellent' ? '#10b981' :
                    zone.quality === 'good' ? '#3b82f6' : '#f59e0b';

      L.circle([zone.lat, zone.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.2,
        radius: zone.radius,
      }).addTo(map);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [latitude, longitude, coverageZones]);

  return <div ref={mapRef} className="w-full h-full rounded-lg" />;
}
