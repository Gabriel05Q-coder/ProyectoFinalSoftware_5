import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { ReportCategory, CitizenReport } from '../../types';
import {
  Search,
  Plus,
  Minus,
  MapPin,
  ChevronRight,
  Filter,
  X,
  Clock,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface ReportMapScreenProps {
  onOpenNotifications: () => void;
}

export const ReportMapScreen: React.FC<ReportMapScreenProps> = ({ onOpenNotifications }) => {
  const { reports, setSelectedReport, setScreen } = useApp();
  const [filter, setFilter] = useState<string>('Todos');
  const [search, setSearch] = useState('');
  const [zoom, setZoom] = useState(1);
  const [activePin, setActivePin] = useState<CitizenReport | null>(null);

  const filterOptions = ['Todos', 'Basura', 'Calles', 'Alumbrado', 'Agua'];

  const filtered = reports.filter(r => {
    const matchesCategory = filter === 'Todos' || r.category === filter;
    const matchesSearch =
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase()) ||
      r.code.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getPinColor = (category: ReportCategory) => {
    switch (category) {
      case 'Basura':
        return '#DC3545'; // Red
      case 'Calles':
        return '#254C32'; // Green
      case 'Alumbrado':
        return '#E69526'; // Yellow/Amber
      case 'Agua':
        return '#2563EB'; // Blue
      default:
        return '#527B45';
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12 flex flex-col">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-2 sm:px-4 pt-2 relative">
        {/* Screen Title */}
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-xs font-bold text-[#527B45]">
            Mapa de Reportes - Olá
          </span>
          <span className="text-[11px] text-gray-500">
            {filtered.length} incidencia(s) registradas
          </span>
        </div>

        {/* Search Bar matching Figma Screen 11 */}
        <div className="relative mb-2.5 z-10 px-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar dirección, sector o folio de reporte..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#527B45]"
          />
        </div>

        {/* Map Container matching Figma Screen 11 (Realistic stylized satellite/vector map) */}
        <div className="flex-1 min-h-[460px] sm:min-h-[540px] rounded-3xl overflow-hidden border border-[#E3DFBA] bg-[#2D4438] relative shadow-card select-none">
          {/* Zoom controls top left matching Figma */}
          <div className="absolute top-3 left-3 z-20 flex flex-col bg-white/90 backdrop-blur-md rounded-xl border border-gray-200 shadow-md overflow-hidden text-[#254C32]">
            <button
              onClick={() => setZoom(prev => Math.min(prev + 0.25, 2))}
              className="p-2 hover:bg-gray-100 transition-colors border-b border-gray-200"
              aria-label="Acercar mapa"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.75))}
              className="p-2 hover:bg-gray-100 transition-colors"
              aria-label="Alejar mapa"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* SVG Map of Olá Street Network */}
          <div
            className="w-full h-full transition-transform duration-300 ease-out origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 800 600"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Dark Green Topography Base */}
              <rect x="0" y="0" width="800" height="600" fill="#2E4639" />

              {/* Natural Reserve / Picachos Mountain Curves */}
              <path
                d="M 100,50 Q 250,20 400,90 T 750,40 L 800,0 L 0,0 Z"
                fill="#24382D"
              />
              <path
                d="M 500,400 Q 650,300 800,450 L 800,600 L 400,600 Z"
                fill="#24382D"
              />

              {/* River / Cascadas de Olá */}
              <path
                d="M 0,220 Q 200,280 400,210 T 800,320"
                stroke="#3D6B58"
                strokeWidth="14"
                fill="none"
              />

              {/* Street Grid pattern matching Figma Screen 11 */}
              <g stroke="#436050" strokeWidth="2" opacity="0.65">
                {/* Horizontal streets */}
                {[80, 140, 200, 260, 320, 380, 440, 500, 560].map(y => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
                ))}
                {/* Vertical avenues */}
                {[60, 130, 200, 270, 340, 410, 480, 550, 620, 690, 760].map(x => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="600" />
                ))}
              </g>

              {/* Main Arterial Highways */}
              <path
                d="M 40,80 L 760,520"
                stroke="#638870"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 120,550 L 700,60"
                stroke="#638870"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Central Plaza / Park */}
              <rect
                x="340"
                y="260"
                width="70"
                height="60"
                rx="6"
                fill="#4E7A5A"
                stroke="#6E9E7A"
                strokeWidth="2"
              />
              <text x="350" y="295" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                Plaza Olá
              </text>

              {/* Render Pins for Filtered Reports */}
              {filtered.map((rep, idx) => {
                // Approximate coordinates mapped to SVG viewbox
                const pinX = 220 + ((rep.coords.lng + 80.6485) * 45000);
                const pinY = 180 + ((rep.coords.lat - 8.4218) * 45000);
                const color = getPinColor(rep.category);
                const isSelected = activePin?.id === rep.id;

                return (
                  <g
                    key={rep.id}
                    transform={`translate(${pinX}, ${pinY})`}
                    className="cursor-pointer transition-transform hover:scale-125"
                    onClick={() => setActivePin(rep)}
                  >
                    {/* Pulsing ring for pending or urgent */}
                    <circle
                      cx="0"
                      cy="0"
                      r="16"
                      fill={color}
                      opacity={isSelected ? "0.45" : "0.2"}
                      className="animate-pulse"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="10"
                      fill={color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Pin Preview Floating Card */}
          {activePin && (
            <div className="absolute top-4 right-4 max-w-xs w-full bg-white rounded-2xl p-3 shadow-modal border border-[#E3DFBA] z-30 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] font-black text-gray-400">
                  {activePin.code}
                </span>
                <button
                  onClick={() => setActivePin(null)}
                  className="p-1 text-gray-400 hover:text-black rounded-full"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex gap-2.5 items-center mb-2">
                <img
                  src={activePin.photoUrl}
                  alt={activePin.type}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span
                    className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full text-white inline-block mb-0.5"
                    style={{ backgroundColor: getPinColor(activePin.category) }}
                  >
                    {activePin.category}
                  </span>
                  <h4 className="text-xs font-black text-[#254C32] truncate">
                    {activePin.type}
                  </h4>
                  <p className="text-[10px] text-gray-500 truncate">
                    {activePin.location}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedReport(activePin);
                  setScreen('my_reports');
                }}
                className="w-full py-1.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] flex items-center justify-center gap-1"
              >
                <span>Ver Seguimiento</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Bottom Filter Pills matching Figma Screen 11 */}
          <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-center gap-1.5 bg-black/40 backdrop-blur-md p-2 rounded-2xl border border-white/10">
            <span className="text-[10px] font-black uppercase tracking-wider text-white px-2">
              FILTRAR POR:
            </span>

            {filterOptions.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  filter === cat
                    ? 'bg-white text-[#254C32] shadow-sm scale-105'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
