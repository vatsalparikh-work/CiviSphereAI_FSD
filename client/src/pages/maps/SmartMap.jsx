import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { Badge } from '../../components/ui/AnimatedCounter';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { HiLocationMarker, HiZoomIn, HiZoomOut, HiRefresh, HiArrowsExpand } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

// Fix leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const createCustomIcon = (emoji, color = '#3b82f6', pulse = false) => {
  const pulseStyle = pulse
    ? `box-shadow:0 0 0 4px ${color}33, 0 0 0 8px ${color}18;animation:emergencyPulse 2s ease-in-out infinite;`
    : '';
  return L.divIcon({
    html: `<div style="background:${color};width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px solid rgba(255,255,255,0.9);box-shadow:0 4px 12px rgba(0,0,0,0.5);${pulseStyle}">${emoji}</div>`,
    className: '',
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -40],
  });
};

const mapPoints = [
  { id: 1, lat: 19.076, lng: 72.877, type: 'resource', title: 'Rice Bags Available', category: 'food',       emoji: '🍚', color: '#00e5b0', urgency: 'high',     owner: 'Priya S.',   trustScore: 82 },
  { id: 2, lat: 19.082, lng: 72.890, type: 'request',  title: 'Winter Clothes Needed',category:'clothing',  emoji: '👕', color: '#ffb020', urgency: 'medium',   owner: 'Arun K.',    trustScore: 68 },
  { id: 3, lat: 19.065, lng: 72.860, type: 'ngo',      title: 'HelpIndia Foundation', category:'ngo',       emoji: '🏢', color: '#b08aff', urgency: 'low',      owner: 'NGO Admin',  trustScore: 91 },
  { id: 4, lat: 19.090, lng: 72.870, type: 'volunteer',title: 'Rahul P. (Volunteer)', category:'volunteer', emoji: '🤝', color: '#4d8eff', urgency: 'low',      owner: 'Rahul P.',   trustScore: 88 },
  { id: 5, lat: 19.055, lng: 72.885, type: 'request',  title: 'Medical Supplies Urgent',category:'medical', emoji: '💊', color: '#ff5f6e', urgency: 'critical', owner: 'Anonymous',  trustScore: 54, pulse: true },
  { id: 6, lat: 19.070, lng: 72.910, type: 'resource', title: 'Laptops for Students', category:'electronics',emoji:'💻',color: '#00e5b0', urgency: 'medium',    owner: 'TechCorp',   trustScore: 95 },
  { id: 7, lat: 19.095, lng: 72.855, type: 'disaster', title: 'Flood Relief Zone',   category:'disaster',  emoji: '🚨', color: '#ff5f6e', urgency: 'critical', owner: 'Admin',      trustScore: 99, pulse: true },
  { id: 8, lat: 19.050, lng: 72.870, type: 'ngo',      title: 'Green Earth NGO',     category:'ngo',       emoji: '🌿', color: '#b08aff', urgency: 'low',      owner: 'GreenEarth', trustScore: 87 },
];

const hotspotZones = [
  { lat: 19.076, lng: 72.877, radius: 1500, color: '#ff5f6e' },
  { lat: 19.060, lng: 72.895, radius: 900,  color: '#ffb020' },
  { lat: 19.090, lng: 72.870, radius: 700,  color: '#ffb020' },
];

const filters = [
  { key: 'all',       label: '🌍 All'        },
  { key: 'resource',  label: '🎁 Resources'  },
  { key: 'request',   label: '📋 Requests'   },
  { key: 'ngo',       label: '🏢 NGOs'       },
  { key: 'volunteer', label: '🤝 Volunteers' },
  { key: 'disaster',  label: '🚨 Emergencies'},
];

const legendItems = [
  { color: '#00e5b0', emoji: '🎁', label: 'Available Resources' },
  { color: '#ffb020', emoji: '📋', label: 'Open Requests'      },
  { color: '#b08aff', emoji: '🏢', label: 'NGO Centers'        },
  { color: '#4d8eff', emoji: '🤝', label: 'Active Volunteers'  },
  { color: '#ff5f6e', emoji: '🚨', label: 'Emergency Zones'    },
];

const urgencyColors = { low: 'success', medium: 'warning', high: 'warning', critical: 'danger' };

export default function SmartMap() {
  const { isAuthenticated } = useAuth();
  const [activeFilter,   setActiveFilter]   = useState('all');
  const [showHeatmap,    setShowHeatmap]    = useState(true);
  const [selectedPoint,  setSelectedPoint]  = useState(null);
  const [showDetail,     setShowDetail]     = useState(false);
  const [isFullscreen,   setIsFullscreen]   = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredPoints = activeFilter === 'all' ? mapPoints : mapPoints.filter(p => p.type === activeFilter);

  // If fullscreen, wrap everything in a fixed overlay container
  const containerClasses = isFullscreen 
    ? "fixed top-16 left-0 right-0 bottom-0 z-50 bg-[var(--color-surface)] p-4 lg:p-6 overflow-y-auto" 
    : "space-y-6";

  return (
    <div className={containerClasses}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">🗺️ Hyperlocal Smart Map</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            Live command center — resources, volunteers, NGOs, and emergencies
          </p>
        </div>
        {isFullscreen && (
           <Button variant="ghost" onClick={() => setIsFullscreen(false)} icon={<HiArrowsExpand />}>
             Exit Fullscreen (ESC)
           </Button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-3 py-2 rounded-xl text-[12px] font-semibold transition-all ${
              activeFilter === f.key
                ? 'bg-gradient-intelligence text-white shadow-[0_4px_16px_rgba(77,142,255,0.35)]'
                : 'bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:border-[var(--color-outline)]'
            }`}
          >
            {f.label}
          </button>
        ))}
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`px-3 py-2 rounded-xl text-[12px] font-semibold border transition-all ${
            showHeatmap
              ? 'bg-[var(--color-error)]/15 border-[var(--color-error)]/40 text-[var(--color-error)]'
              : 'bg-[var(--color-surface-container)] border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)]'
          }`}
        >
          🔥 Heatmap {showHeatmap ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Map + Sidebar Layout */}
      <div className="grid lg:grid-cols-4 gap-5 h-full">
        {/* Map */}
        <div className={`lg:col-span-3 ${isFullscreen ? 'h-[calc(100vh-140px)]' : 'h-[600px]'}`}>
          <GlassCard className="p-0 overflow-hidden h-full relative" hover={false}>
            {/* Map Action Buttons Overlays */}
            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
              {!isFullscreen && (
                <button title="Fullscreen Mode" onClick={() => setIsFullscreen(true)} className="w-10 h-10 rounded-xl bg-[var(--color-surface-container)]/90 backdrop-blur-md border border-[var(--color-outline-variant)] shadow-lg flex items-center justify-center text-[var(--color-on-surface)] hover:text-white hover:bg-[var(--color-primary)] transition-all">
                  <HiArrowsExpand size={20} />
                </button>
              )}
            </div>

            <div className="w-full h-full">
              <MapContainer center={[19.076, 72.877]} zoom={13} style={{ height: '100%', width: '100%', zIndex: 10 }} scrollWheelZoom>
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />

                {/* Heatmap zones */}
                {showHeatmap && hotspotZones.map((zone, i) => (
                  <Circle key={i} center={[zone.lat, zone.lng]} radius={zone.radius}
                    pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.14, weight: 1.5 }}
                  />
                ))}

                {/* Markers */}
                {filteredPoints.map(point => (
                  <Marker
                    key={point.id}
                    position={[point.lat, point.lng]}
                    icon={createCustomIcon(point.emoji, point.color, point.pulse)}
                    eventHandlers={{ click: () => { setSelectedPoint(point); setShowDetail(true); } }}
                  >
                    <Popup className="custom-popup">
                      <div className="p-1 min-w-[180px]">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{point.emoji}</span>
                          <strong className="text-sm text-gray-800">{point.title}</strong>
                        </div>
                        <p className="text-[11px] text-gray-500">Type: {point.type} · Urgency: {point.urgency}</p>
                        <p className="text-[11px] text-gray-500">Owner: {point.owner} · Trust: {point.trustScore}%</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Legend */}
          <GlassCard hover={false}>
            <h3 className="text-[var(--color-on-surface)] font-semibold text-[14px] mb-3">📍 Legend</h3>
            <div className="space-y-2">
              {legendItems.map(item => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full shrink-0" style={{ background: item.color }} />
                  <span className="text-[var(--color-on-surface-variant)] text-[12px]">{item.emoji} {item.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Area Stats */}
          <GlassCard hover={false}>
            <h3 className="text-[var(--color-on-surface)] font-semibold text-[14px] mb-3">📊 Area Stats</h3>
            <div className="space-y-2.5">
              {[
                { label: 'Resources', value: mapPoints.filter(p => p.type === 'resource').length,  color: 'text-[var(--color-success)]' },
                { label: 'Open Requests', value: mapPoints.filter(p => p.type === 'request').length,color: 'text-[var(--color-warning)]' },
                { label: 'NGOs Active', value: mapPoints.filter(p => p.type === 'ngo').length,      color: 'text-[var(--color-tertiary)]' },
                { label: 'Volunteers', value: mapPoints.filter(p => p.type === 'volunteer').length, color: 'text-[var(--color-primary)]' },
                { label: 'Hotspot Zones', value: hotspotZones.length, color: 'text-[var(--color-error)]' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-[var(--color-on-surface-variant)] text-[13px]">{stat.label}</span>
                  <span className={`font-bold text-[13px] ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Selected Point Detail */}
          <AnimatePresence>
            {selectedPoint && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
                <GlassCard className="border border-[var(--color-primary)]/30" hover={false}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-[var(--color-on-surface)] font-semibold text-[14px] flex items-center gap-2">
                      <span>{selectedPoint.emoji}</span>
                      <span className="leading-tight">{selectedPoint.title}</span>
                    </h3>
                    <button onClick={() => setSelectedPoint(null)} className="text-[var(--color-on-surface-variant)] text-lg leading-none hover:text-[var(--color-on-surface)] shrink-0">×</button>
                  </div>
                  <div className="space-y-1.5 text-[12px]">
                    <div className="flex justify-between">
                      <span className="text-[var(--color-on-surface-variant)]">Type</span>
                      <Badge variant="primary">{selectedPoint.type}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--color-on-surface-variant)]">Urgency</span>
                      <Badge variant={urgencyColors[selectedPoint.urgency]}>{selectedPoint.urgency}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--color-on-surface-variant)]">Posted by</span>
                      <span className="text-[var(--color-on-surface)] font-medium">{selectedPoint.owner}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--color-on-surface-variant)]">Trust Score</span>
                      <span className="text-[var(--color-success)] font-bold">{selectedPoint.trustScore}%</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
