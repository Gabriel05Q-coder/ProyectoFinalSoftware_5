import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, X, ChevronRight } from 'lucide-react';

interface AlertBannerProps {
  onViewDetails?: () => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ onViewDetails }) => {
  const { alertDismissed, setAlertDismissed, serviceNotices, setScreen } = useApp();

  if (alertDismissed) return null;

  // Find the primary high severity notice or default to the Figma banner
  const activeNotice = serviceNotices.find(n => n.severity === 'alta' && n.status === 'activo');

  const title = activeNotice
    ? activeNotice.title
    : 'Reparación de tuberías en la calle principal programada para hoy a las 02:00 PM.';

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#FDE8E9] border border-[#F8B4B7] p-3.5 shadow-sm transition-all hover:shadow-md animate-in fade-in slide-in-from-top duration-300">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[#DC3545]/15 text-[#DC3545] shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5 stroke-[2.2]" />
        </div>
        <div className="flex-1 pr-6 cursor-pointer" onClick={onViewDetails || (() => setScreen('services'))}>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#DC3545] text-white">
              Alerta Comunitaria
            </span>
            <span className="text-[11px] text-[#842029] font-medium">Distrito de Olá</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[#58151c] mt-1 line-clamp-2 leading-snug">
            {title}
          </p>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#DC3545] mt-1 hover:underline">
            <span>Ver avisos de servicios</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
      <button
        onClick={e => {
          e.stopPropagation();
          setAlertDismissed(true);
        }}
        className="absolute top-2.5 right-2.5 p-1 rounded-full text-[#842029] hover:bg-[#F8B4B7]/40 transition-colors"
        aria-label="Cerrar alerta"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
