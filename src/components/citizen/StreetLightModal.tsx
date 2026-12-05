import React from 'react';
import { X, Lightbulb, CheckCircle2, AlertTriangle, Wrench } from 'lucide-react';

interface StreetLightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportLight: () => void;
}

export const StreetLightModal: React.FC<StreetLightModalProps> = ({
  isOpen,
  onClose,
  onReportLight
}) => {
  if (!isOpen) return null;

  const sectors = [
    { name: 'Olá Centro (Casco Antiguo)', status: 'Óptimo', coverage: '98%', led: '100% LED' },
    { name: 'Vía hacia Los Picachos', status: 'En Mantenimiento', coverage: '85%', led: '70% LED' },
    { name: 'Sector El Palmar', status: 'Óptimo', coverage: '92%', led: '80% LED' },
    { name: 'La Pava', status: 'Revisión Programada', coverage: '80%', led: '60% LED' },
    { name: 'El Copé', status: 'Óptimo', coverage: '90%', led: '75% LED' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Alumbrado Público y Luminarias
              </h3>
              <p className="text-[11px] text-gray-500">Mantenimiento y Cobertura de Calles de Olá</p>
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
          {/* Quick action button */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-black text-amber-950">
                ¿Hay una bombilla quemada o poste dañado?
              </h4>
              <p className="text-[11px] text-amber-800">
                El equipo de electricistas atiende reportes en un plazo de 24 a 48 horas.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onReportLight();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shrink-0 ml-2"
            >
              Reportar Lámpara
            </button>
          </div>

          <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider pt-1">
            Estado de Cobertura por Corregimiento:
          </h4>

          <div className="space-y-2">
            {sectors.map((sec, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-extrabold text-[#254C32] block">{sec.name}</span>
                  <span className="text-[11px] text-gray-500">
                    Cobertura: {sec.coverage} · {sec.led}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    sec.status === 'Óptimo'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {sec.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
