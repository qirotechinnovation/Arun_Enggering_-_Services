import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { districtLocations as locations } from '../../data/districtLocations';

const TILE_LAYERS = {
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    thumbBg: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/7/52/83',
    thumbLabel: 'Satellite',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '© <a href="https://www.esri.com/">Esri</a> World Imagery',
    thumbBg: 'https://tile.openstreetmap.org/7/83/52.png',
    thumbLabel: 'Map',
  },
};

// Use forwardRef so Contact.jsx can call flyToDistrict(name) on this component
const DistrictMap = forwardRef((props, ref) => {
  const mapRef      = useRef(null);
  const mapInstance = useRef(null);
  const tileRef     = useRef(null);
  const markersRef  = useRef({});   // { name -> L.Marker }
  const [activeLayer, setActiveLayer]     = useState('street');
  const [scrollEnabled, setScrollEnabled] = useState(false);

  // ── Expose flyToDistrict to parent ──────────────────────────
  useImperativeHandle(ref, () => ({
    flyToDistrict(name) {
      const map    = mapInstance.current;
      const marker = markersRef.current[name];
      if (!map || !marker) return;

      // Enable scroll interaction while animating
      setScrollEnabled(true);

      // Smooth fly animation to district
      map.flyTo(marker.getLatLng(), 11, { duration: 1.2, easeLinearity: 0.3 });

      // Open popup after fly completes
      setTimeout(() => {
        marker.openPopup();
      }, 1300);
    },
  }));

  // ── Initialise map once ──────────────────────────────────────
  useEffect(() => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id   = 'leaflet-css';
      link.rel  = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    import('leaflet').then((L) => {
      if (mapInstance.current) return;

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current, {
        center: [15.8, 76.2],
        zoom: 7,
        zoomControl: true,
        scrollWheelZoom: false,
      });
      mapInstance.current = map;

      tileRef.current = L.tileLayer(TILE_LAYERS.street.url, {
        attribution: TILE_LAYERS.street.attribution,
        maxZoom: 18,
      }).addTo(map);

      // HQ red drop pin
      const hqIcon = L.divIcon({
        className: '',
        html: `<div style="width:36px;height:36px;background:#E31E24;border:3px solid #fff;
          border-radius:50% 50% 50% 0;transform:rotate(-45deg);
          box-shadow:0 4px 14px rgba(214,40,40,.55);
          display:flex;align-items:center;justify-content:center;">
          <span style="transform:rotate(45deg);font-size:14px;line-height:1;">⚡</span></div>`,
        iconSize:    [36, 36],
        iconAnchor:  [18, 36],
        popupAnchor: [0, -40],
      });

      // Service red dot
      const serviceIcon = L.divIcon({
        className: '',
        html: `<div style="width:22px;height:22px;background:#E31E24;border:3px solid #fff;
          border-radius:50%;box-shadow:0 2px 8px rgba(227,30,36,.5);"></div>`,
        iconSize:    [22, 22],
        iconAnchor:  [11, 22],
        popupAnchor: [0, -26],
      });

      // Create markers and store by name
      locations.forEach((loc) => {
        const icon  = loc.type === 'hq' ? hqIcon : serviceIcon;
        const popup = `
          <div style="font-family:'Open Sans',sans-serif;min-width:170px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
              <div style="width:8px;height:8px;border-radius:50%;
                background:#E31E24;flex-shrink:0;"></div>
              <strong style="font-size:13px;color:#0f172a;">${loc.name}</strong>
            </div>
            <p style="font-size:11px;color:#64748b;margin:0;font-weight:600;">${loc.desc}</p>
            ${loc.type === 'hq' ? `
              <div style="margin-top:8px;padding-top:8px;border-top:1px solid #f1f5f9;">
                <a href="tel:9370854110"
                   style="font-size:11px;color:#E31E24;font-weight:700;text-decoration:none;">
                  📞 Call: 9370854110
                </a>
              </div>` : ''}
          </div>`;

        const marker = L.marker([loc.lat, loc.lng], { icon })
          .addTo(map)
          .bindPopup(popup, { maxWidth: 220 });

        markersRef.current[loc.name] = marker;
      });
    });

    return () => {
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
    };
  }, []);

  // ── Swap tile layer ──────────────────────────────────────────
  useEffect(() => {
    if (!mapInstance.current || !tileRef.current) return;
    import('leaflet').then((L) => {
      tileRef.current.remove();
      const layer = TILE_LAYERS[activeLayer];
      tileRef.current = L.tileLayer(layer.url, {
        attribution: layer.attribution,
        maxZoom: 18,
      }).addTo(mapInstance.current);
    });
  }, [activeLayer]);

  // ── Scroll wheel zoom toggle ─────────────────────────────────
  useEffect(() => {
    if (!mapInstance.current) return;
    if (scrollEnabled) mapInstance.current.scrollWheelZoom.enable();
    else               mapInstance.current.scrollWheelZoom.disable();
  }, [scrollEnabled]);

  const nextLayer = activeLayer === 'street' ? 'satellite' : 'street';
  const thumb     = TILE_LAYERS[activeLayer];

  return (
    <div className="relative w-full h-full" style={{ minHeight: 480 }}>

      {/* Google-Maps-style layer thumbnail (bottom-left) */}
      <div style={{ position: 'absolute', bottom: 28, left: 12, zIndex: 1000 }}>
        <button
          onClick={() => setActiveLayer(nextLayer)}
          title={`Switch to ${thumb.thumbLabel} view`}
          style={{
            width: 64, height: 64, padding: 0,
            border: '2px solid #fff', borderRadius: 8,
            boxShadow: '0 2px 10px rgba(0,0,0,.4)',
            cursor: 'pointer', overflow: 'hidden',
            position: 'relative', background: '#ccc',
          }}
        >
          <img
            src={thumb.thumbBg}
            alt={thumb.thumbLabel}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <span style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(0,0,0,0.55)', color: '#fff',
            fontSize: 9, fontWeight: 800, textAlign: 'center',
            padding: '2px 0', letterSpacing: '0.05em',
            textTransform: 'uppercase', fontFamily: 'system-ui,sans-serif',
          }}>
            {thumb.thumbLabel}
          </span>
        </button>
      </div>

      {/* Click-to-interact overlay */}
      {!scrollEnabled && (
        <div
          onClick={() => setScrollEnabled(true)}
          style={{ position: 'absolute', inset: 0, zIndex: 999, cursor: 'pointer' }}
          className="flex items-center justify-center"
        >
          <div className="bg-[#0F172A]/65 backdrop-blur-sm rounded-2xl px-5 py-3 pointer-events-none">
            <span className="text-white text-xs font-black">🖱️ Click map to interact</span>
          </div>
        </div>
      )}

      {/* Map container */}
      <div
        ref={mapRef}
        onMouseLeave={() => setScrollEnabled(false)}
        style={{ width: '100%', height: '100%', minHeight: 480 }}
      />
    </div>
  );
});

DistrictMap.displayName = 'DistrictMap';
export default DistrictMap;


