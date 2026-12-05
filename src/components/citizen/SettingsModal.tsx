import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Type, Eye, RotateCcw, ShieldCheck } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    largeFont,
    setLargeFont,
    highContrast,
    setHighContrast,
    resetAllData
  } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-modal border border-[#E3DFBA] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-black text-[#254C32] mb-1">
          Configuración y Accesibilidad
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          Personaliza la experiencia para que sea más cómoda para ti o para adultos mayores.
        </p>

        <div className="space-y-4">
          {/* Large font toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="flex items-center gap-2.5">
              <Type className="w-5 h-5 text-[#527B45]" />
              <div>
                <span className="text-xs font-bold text-[#254C32] block">Texto Grande</span>
                <span className="text-[10px] text-gray-400">Lectura accesible para adultos mayores</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={largeFont}
              onChange={e => setLargeFont(e.target.checked)}
              className="w-5 h-5 rounded text-[#527B45] focus:ring-[#527B45] cursor-pointer"
            />
          </div>

          {/* High contrast toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-[#527B45]" />
              <div>
                <span className="text-xs font-bold text-[#254C32] block">Alto Contraste</span>
                <span className="text-[10px] text-gray-400">Mayor definición de textos y bordes</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={e => setHighContrast(e.target.checked)}
              className="w-5 h-5 rounded text-[#527B45] focus:ring-[#527B45] cursor-pointer"
            />
          </div>

          {/* Reset Demo Data */}
          <div className="pt-2 border-t border-gray-100">
            <button
              onClick={() => {
                if (window.confirm('¿Deseas reiniciar los datos de demostración a su estado inicial?')) {
                  resetAllData();
                  onClose();
                }
              }}
              className="w-full py-2.5 px-3 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restablecer Datos de Demostración</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
