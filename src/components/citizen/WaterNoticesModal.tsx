import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Droplets, AlertTriangle, Phone, CheckCircle2, Plus } from 'lucide-react';

interface WaterNoticesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportLeak: () => void;
}

export const WaterNoticesModal: React.FC<WaterNoticesModalProps> = ({
  isOpen,
  onClose,
  onReportLeak
}) => {
  const { serviceNotices } = useApp();

  if (!isOpen) return null;

  const waterNotices = serviceNotices.filter(n => n.serviceType === 'agua');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Droplets className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Avisos y Estado de Agua Potable
              </h3>
              <p className="text-[11px] text-gray-500">Acueductos Rurales y Junta Administradora Olá</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
          {/* Action to report a leak */}
          <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-blue-950">
                ¿Detectaste una fuga o baja presión en tu calle?
              </span>
            </div>
            <button
              onClick={() => {
                onClose();
                onReportLeak();
              }}
              className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors whitespace-nowrap shadow-xs"
            >
              Reportar Fuga
            </button>
          </div>

          <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider pt-1">
            Comunicados y Mantenimientos Activos:
          </h4>

          {waterNotices.length === 0 ? (
            <p className="text-xs text-gray-400 py-6 text-center">
              No hay alertas de suspensión de agua reportadas en este momento.
            </p>
          ) : (
            waterNotices.map(notice => (
              <div
                key={notice.id}
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#FDFBD4]/40 space-y-1.5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-[#DC3545]/15 text-[#DC3545] text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {notice.severity === 'alta' ? 'CORTE URGENTE' : 'MANTENIMIENTO'}
                  </span>
                  <span className="text-[11px] text-gray-400 font-semibold">
                    {notice.date} {notice.time ? `· ${notice.time}` : ''}
                  </span>
                </div>

                <h5 className="text-xs sm:text-sm font-black text-[#254C32]">
                  {notice.title}
                </h5>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {notice.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[11px] text-gray-500">
                  <span>
                    Sector afectado: <strong className="text-[#254C32]">{notice.affectedSector}</strong>
                  </span>
                  {notice.contactPhone && (
                    <span className="flex items-center gap-1 font-bold text-[#527B45]">
                      <Phone className="w-3 h-3" /> {notice.contactPhone}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
