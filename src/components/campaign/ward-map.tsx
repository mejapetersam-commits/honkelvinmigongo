import { useEffect, useRef, useState } from 'react';
import type { GeoJSON, Map as LeafletMap, Path } from 'leaflet';
import 'leaflet/dist/leaflet.css';

const wards = [
  { name: 'Bahati', color: '#00602b' },
  { name: 'Dundori', color: '#b3121f' },
  { name: 'Kabatini', color: '#d98200' },
  { name: 'Kiamaina', color: '#1d5fa8' },
  { name: 'Lanet/Umoja', color: '#7a3d91' },
];

export function WardMap() {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<GeoJSON | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const select = (name: string | null) => {
    setActive(name);
    layer.current?.eachLayer((l: any) => {
      const on = l.feature.properties.name === name;
      (l as Path).setStyle({ fillOpacity: on ? 0.6 : 0.25, weight: on ? 4 : 2 });
      if (on) map.current?.fitBounds(l.getBounds(), { animate: false, padding: [20, 20] });
    });
    if (!name && layer.current) map.current?.fitBounds(layer.current.getBounds(), { animate: false, padding: [20, 20] });
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const L = (await import('leaflet')).default;
        const res = await fetch('/bahati-wards.geojson');
        if (!res.ok) throw new Error('Ward data unavailable');
        const data = await res.json();
        if (cancelled || !box.current) return;
        const m = L.map(box.current, { scrollWheelZoom: false });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors | Wards: HDX' }).addTo(m);
        const g = L.geoJSON(data, {
          style: f => { const color = wards.find(w => w.name === f?.properties.name)?.color; return { color, fillColor: color, weight: 2, fillOpacity: 0.25 }; },
          onEachFeature: (f, l) => { l.bindTooltip(f.properties.name, { permanent: true, direction: 'center' }); l.on('click', () => select(f.properties.name)); },
        }).addTo(m);
        m.fitBounds(g.getBounds(), { padding: [20, 20] });
        map.current = m; layer.current = g;
      } catch { setFailed(true); }
    })();
    return () => { cancelled = true; map.current?.remove(); map.current = null; layer.current = null; };
  }, []);

  return <div>
    <div className="ward-buttons">
      {wards.map(w => <button type="button" key={w.name} aria-pressed={active === w.name} onClick={() => select(w.name)}><span style={{ background: w.color }} />{w.name}</button>)}
      <button type="button" onClick={() => select(null)}>All wards</button>
    </div>
    {failed ? <p>The map could not load. Please refresh the page.</p> : <div ref={box} className="ward-map" role="region" aria-label="Map of Bahati Constituency wards" />}
  </div>;
}
