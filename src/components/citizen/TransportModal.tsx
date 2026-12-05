import React from 'react';
import { X, Bus, Clock, MapPin, DollarSign, AlertCircle } from 'lucide-react';

interface TransportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TransportModal: React.FC<TransportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const routes = [
    {
      name: 'Ruta 1: Olá (Parque Central) ↔ Penonomé (Terminal)',
      frecuencia: 'Cada 30 - 45 minutos',
      horario: '05:00 AM - 07:00 PM',
      tarifa: '$1.75',
      paradas: 'Olá, Natá de los Caballeros, Churubé, Penonomé Centro, Terminal de Transporte'
    },
    {
      name: 'Ruta 2: Olá ↔ El Copé y Los Picachos',
      frecuencia: 'Cada 1 hora',
      horario: '06:00 AM - 06:00 PM',
      tarifa: '$0.75',
      paradas: 'Plaza Central, Vía Cascada, Entrada Los Picachos, Escuela de El Copé'
    },
    {
      name: 'Ruta 3: Olá ↔ La Pava y El Palmar',
      frecuencia: 'Servicio de Chivas Rurales (4 salidas al día)',
      horario: '06:30 AM, 10:30 AM, 02:00 PM, 05:30 PM',
      tarifa: '$1.25',
      paradas: 'Mercado Municipal, Cruce La Pava, Centro Comunitario El Palmar'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Bus className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Transporte Comunitario de Olá
              </h3>
              <p className="text-[11px] text-gray-500">Rutas, Horarios y Tarifas Oficiales 2026</p>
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
          <div className="p-3 rounded-2xl bg-purple-50/70 border border-purple-200 text-xs text-purple-950 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
            <p>
              Tarifas reguladas por la Autoridad de Tránsito y Transporte Terrestre (ATTT) y la Alcaldía de Olá. Descuento del 50% para adultos mayores y estudiantes en uniforme.
            </p>
          </div>

          <div className="space-y-3">
            {routes.map((r, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#FDFBD4]/30 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-black text-[#254C32]">
                    {r.name}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#527B45] text-white text-xs font-black">
                    {r.tarifa}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-600 bg-white p-2.5 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#527B45]" />
                    <span>{r.horario}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bus className="w-3.5 h-3.5 text-[#527B45]" />
                    <span>{r.frecuencia}</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-500">
                  <strong>Principales paradas:</strong> {r.paradas}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
