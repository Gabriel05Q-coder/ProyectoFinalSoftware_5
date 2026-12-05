import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { WasteGuideModal } from './WasteGuideModal';
import {
  Trash2,
  Bell,
  BookOpen,
  MapPin,
  Calendar,
  ChevronLeft,
  Truck,
  RotateCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface WasteCollectionScreenProps {
  onOpenNotifications: () => void;
}

export const WasteCollectionScreen: React.FC<WasteCollectionScreenProps> = ({ onOpenNotifications }) => {
  const { wasteStatus, setScreen, addNotification } = useApp();
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [selectedSector, setSelectedSector] = useState(wasteStatus.routes[3]?.sectorName || wasteStatus.sector);
  const [reminderSet, setReminderSet] = useState(false);
  const [selectedDay, setSelectedDay] = useState(4); // Thursday in calendar
  const [showAllRoutes, setShowAllRoutes] = useState(false);

  const handleSetReminder = () => {
    setReminderSet(true);
    addNotification({
      title: 'Recordatorio Activado: Recolección de Basura',
      message: `Te avisaremos 15 minutos antes de las 08:30 AM en ${selectedSector}.`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio'
    });
  };

  const calendarDays = [
    { dayName: 'L', num: 28, isCurrentMonth: false, hasPickup: true },
    { dayName: 'M', num: 29, isCurrentMonth: false, hasPickup: false },
    { dayName: 'M', num: 30, isCurrentMonth: false, hasPickup: true },
    { dayName: 'J', num: 31, isCurrentMonth: false, hasPickup: false },
    { dayName: 'V', num: 1, isCurrentMonth: true, hasPickup: true, isToday: false },
    { dayName: 'S', num: 2, isCurrentMonth: true, hasPickup: false },
    { dayName: 'D', num: 3, isCurrentMonth: true, hasPickup: false },
    { dayName: 'L', num: 4, isCurrentMonth: true, hasPickup: true },
    { dayName: 'M', num: 5, isCurrentMonth: true, hasPickup: false },
    { dayName: 'M', num: 6, isCurrentMonth: true, hasPickup: true },
    { dayName: 'J', num: 7, isCurrentMonth: true, hasPickup: true, isSelected: true },
    { dayName: 'V', num: 8, isCurrentMonth: true, hasPickup: true },
    { dayName: 'S', num: 9, isCurrentMonth: true, hasPickup: false },
    { dayName: 'D', num: 10, isCurrentMonth: true, hasPickup: false },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      {/* Top Header */}
      <Header
        title="Comunidad Inteligente"
        showBack
        onBack={() => setScreen('services')}
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        {/* Breadcrumb matching Figma Screen 09 */}
        <div className="flex items-center gap-1.5 text-xs text-[#527B45] font-semibold">
          <button onClick={() => setScreen('services')} className="hover:underline">
            Servicios
          </button>
          <span>/</span>
          <span className="text-[#254C32] font-extrabold">Recolección de Basura</span>
        </div>

        {/* Current Sector Badge / Selector */}
        <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white border border-[#E3DFBA] shadow-xs">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#527B45]" />
            <span className="text-xs font-bold text-[#254C32]">{selectedSector}</span>
          </div>
          <select
            value={selectedSector}
            onChange={e => setSelectedSector(e.target.value)}
            className="text-[11px] font-bold text-[#527B45] bg-[#F3F0D9] px-2 py-1 rounded-xl border-none focus:ring-0 cursor-pointer"
          >
            {wasteStatus.routes.map(r => (
              <option key={r.id} value={r.sectorName}>
                {r.sectorName}
              </option>
            ))}
          </select>
        </div>

        {/* Big Next Collection Card matching Figma Screen 09 */}
        <div className="bg-white rounded-3xl p-5 border border-[#E3DFBA] shadow-card relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#527B45]/15 text-[#527B45] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#527B45] animate-pulse" />
              PRÓXIMA RECOLECCIÓN
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#254C32] leading-tight mb-2">
            {wasteStatus.nextDate}
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
            Prepare sus residuos de tipo <strong className="text-[#254C32]">{wasteStatus.wasteType}</strong>. Recuerde sacar la bolsa 15 minutos antes.
          </p>

          {/* Action buttons matching Figma */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleSetReminder}
              className={`py-3 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs active:scale-95 ${
                reminderSet
                  ? 'bg-[#254C32] text-white'
                  : 'bg-[#527B45] text-white hover:bg-[#436737]'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>{reminderSet ? '¡Alerta lista!' : 'Recordarme'}</span>
            </button>

            <button
              onClick={() => setIsGuideOpen(true)}
              className="py-3 px-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-[#F3F0D9] transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <BookOpen className="w-4 h-4 text-[#527B45]" />
              <span>Guía de Residuos</span>
            </button>
          </div>
        </div>

        {/* Live Truck Location Section matching Figma Screen 09 */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E3DFBA] shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-[#254C32]">
                Ubicación del Camión
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#254C32] text-white text-[10px] font-black uppercase tracking-wider animate-pulse">
                {wasteStatus.truckStatus}
              </span>
            </div>
            <span className="text-[11px] text-gray-400 font-medium">
              {wasteStatus.lastUpdate}
            </span>
          </div>

          {/* Stylized Interactive Live Map */}
          <div className="relative h-56 sm:h-72 rounded-2xl overflow-hidden border border-[#E3DFBA] bg-[#E8EEDC] shadow-inner">
            {/* Vector Roads */}
            <svg className="w-full h-full" viewBox="0 0 600 350">
              {/* Background terrain blocks */}
              <rect x="0" y="0" width="600" height="350" fill="#E8EEDC" />
              <rect x="50" y="40" width="160" height="90" rx="8" fill="#DCE7CD" />
              <rect x="240" y="30" width="140" height="80" rx="8" fill="#DCE7CD" />
              <rect x="410" y="40" width="150" height="100" rx="8" fill="#DCE7CD" />
              <rect x="60" y="180" width="150" height="130" rx="8" fill="#DCE7CD" />
              <rect x="250" y="210" width="130" height="100" rx="8" fill="#DCE7CD" />
              <rect x="420" y="190" width="140" height="120" rx="8" fill="#DCE7CD" />

              {/* Park area */}
              <circle cx="310" cy="160" r="35" fill="#B9CE9E" />
              <text x="290" y="165" fontSize="10" fill="#254C32" fontWeight="bold">Parque</text>

              {/* Secondary Streets */}
              <path d="M0,160 L600,160" stroke="#FFFFFF" strokeWidth="18" />
              <path d="M230,0 L230,350" stroke="#FFFFFF" strokeWidth="16" />
              <path d="M400,0 L400,350" stroke="#FFFFFF" strokeWidth="16" />
              <path d="M0,160 L600,160" stroke="#E3DFBA" strokeWidth="2" strokeDasharray="6,6" />

              {/* Active Collection Route Path (Green Highlight) */}
              <path
                d="M50,160 L230,160 L230,60 L400,60 L400,280"
                stroke="#527B45"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity="0.85"
              />

              {/* Completed route dots */}
              <circle cx="50" cy="160" r="5" fill="#527B45" />
              <circle cx="230" cy="160" r="5" fill="#527B45" />
              <circle cx="230" cy="60" r="5" fill="#527B45" />

              {/* Moving / Current Collection Truck Location */}
              <g transform="translate(320, 60)">
                {/* Radar Ring */}
                <circle cx="0" cy="0" r="22" fill="#527B45" opacity="0.25" className="animate-ping" />
                <circle cx="0" cy="0" r="16" fill="#254C32" />
                <Truck x="-8" y="-8" width="16" height="16" color="#FFFFFF" />
              </g>

              {/* Destination Point / User house */}
              <g transform="translate(400, 280)">
                <circle cx="0" cy="0" r="14" fill="#E69526" />
                <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
              </g>
            </svg>

            {/* Float Info Card over Map */}
            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-2.5 rounded-xl border border-[#E3DFBA] shadow-md flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#527B45] text-white flex items-center justify-center font-bold">
                  🚚
                </div>
                <div>
                  <span className="font-extrabold text-[#254C32] block">
                    Camión #03 · RUTA ACTIVA
                  </span>
                  <span className="text-[11px] text-gray-500">
                    {wasteStatus.truckLocation.street}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-[#527B45] uppercase tracking-wider block">
                  Aproximación
                </span>
                <span className="text-xs font-black text-[#254C32]">~18 mins</span>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Section matching Figma Screen 09 */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E3DFBA] shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm sm:text-base font-extrabold text-[#254C32]">
              Calendario de Recolección
            </h3>
            <button
              onClick={() => setShowAllRoutes(!showAllRoutes)}
              className="text-xs font-extrabold text-[#527B45] hover:underline"
            >
              {showAllRoutes ? 'Ocultar rutas' : 'Ver Todo'}
            </button>
          </div>

          {/* Days Ribbon */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center select-none">
            {calendarDays.slice(7, 14).map((d, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedDay(d.num)}
                className={`p-2 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                  d.num === selectedDay
                    ? 'bg-[#527B45] text-white shadow-card scale-105'
                    : 'bg-[#FDFBD4]/50 hover:bg-[#F3F0D9] text-[#254C32]'
                }`}
              >
                <span className="text-[10px] font-bold uppercase opacity-80">
                  {d.dayName}
                </span>
                <span className="text-sm font-black mt-0.5">{d.num}</span>
                {d.hasPickup && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-1 ${
                      d.num === selectedDay ? 'bg-white' : 'bg-[#527B45]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* All routes drawer / table when 'Ver Todo' is clicked */}
          {showAllRoutes && (
            <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
              <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider mb-2">
                Horario de Todas las Rutas del Distrito:
              </h4>
              <div className="space-y-2">
                {wasteStatus.routes.map(r => (
                  <div
                    key={r.id}
                    className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                  >
                    <div>
                      <span className="font-extrabold text-[#254C32]">{r.sectorName}</span>
                      <p className="text-[11px] text-gray-500">
                        Días: {r.days.join(', ')} · {r.schedule}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#A8BE83]/30 text-[#254C32] text-[10px] font-bold self-start sm:self-auto">
                      {r.wasteType}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Guide Modal */}
      <WasteGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
};
