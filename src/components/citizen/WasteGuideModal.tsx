import React from 'react';
import { X, Apple, Recycle, Trash, AlertOctagon, CheckCircle2 } from 'lucide-react';

interface WasteGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WasteGuideModal: React.FC<WasteGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const categories = [
    {
      title: 'Residuos Orgánicos',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badge: 'Bolsa Verde / Biodegradable',
      icon: Apple,
      examples: 'Restos de frutas, verduras, cáscaras, borra de café, hojas secas, restos de jardín.',
      tip: 'Ideales para elaborar compost casero o para abonar los cultivos del distrito.'
    },
    {
      title: 'Inorgánicos Reciclables',
      color: 'bg-blue-50 border-blue-200 text-blue-900',
      badge: 'Bolsa Azul / Contenedor Limpio',
      icon: Recycle,
      examples: 'Botellas plásticas (PET), latas de aluminio, cajas de cartón limpias, papel periódico, envases de vidrio.',
      tip: 'Enjuaga y escurre los envases antes de depositarlos para evitar malos olores.'
    },
    {
      title: 'Inorgánicos No Reciclables',
      color: 'bg-amber-50 border-amber-200 text-amber-900',
      badge: 'Bolsa Negra / Común',
      icon: Trash,
      examples: 'Envolturas de golosinas sucias, papel higiénico, toallas sanitarias, vajilla rota, servilletas usadas.',
      tip: 'Cierra bien las bolsas para evitar que animales las rompan en la vía pública.'
    },
    {
      title: 'Residuos Especiales y Peligrosos',
      color: 'bg-rose-50 border-rose-200 text-rose-900',
      badge: 'Punto Limpio Municipal',
      icon: AlertOctagon,
      examples: 'Pilas y baterías, bombillas fluorescentes, medicamentos vencidos, envases de pesticidas agrícolas.',
      tip: 'No los arrojes al camión de aseo regular. Llévalos al Centro de Acopio de la Alcaldía de Olá.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#527B45]/15 text-[#527B45] flex items-center justify-center">
              <Recycle className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Guía de Clasificación de Residuos
              </h3>
              <p className="text-[11px] text-gray-500">Programa Municipal Olá Limpio y Sostenible</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className={`p-3.5 rounded-2xl border ${cat.color} space-y-1.5`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <h4 className="text-xs sm:text-sm font-extrabold">{cat.title}</h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/70 shadow-2xs">
                    {cat.badge}
                  </span>
                </div>
                <p className="text-xs opacity-90 leading-relaxed font-medium">
                  <strong>Incluye:</strong> {cat.examples}
                </p>
                <p className="text-[11px] opacity-75 italic">
                  💡 {cat.tip}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <span className="text-[11px] text-gray-500 font-semibold">
            ¡Tu colaboración mantiene limpio a Olá!
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
