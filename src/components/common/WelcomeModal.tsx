import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, CheckCircle2, ShieldCheck, MapPin, Truck, HelpCircle, X } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  const { welcomeModalDismissed, setWelcomeModalDismissed, setScreen } = useApp();
  const [dontShowAgain, setDontShowAgain] = React.useState(false);

  if (!isOpen || welcomeModalDismissed) return null;

  const handleConfirm = () => {
    if (dontShowAgain) {
      setWelcomeModalDismissed(true);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-modal border border-[#E3DFBA] relative overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#527B45] via-[#A8BE83] to-[#254C32]" />

        <button
          onClick={handleConfirm}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#527B45]/15 flex items-center justify-center text-[#527B45]">
            <Sparkles className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#527B45]">
              Plataforma Comunitaria Digital
            </span>
            <h2 className="text-xl font-extrabold text-[#254C32] leading-tight">
              ¡Bienvenido al Distrito de Olá!
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#4A5D4E] leading-relaxed mb-4">
          Esta plataforma oficial conecta a los vecinos de Olá con los servicios y autoridades municipales para construir un distrito más transparente, limpio y participativo.
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-5 text-xs text-[#254C32]">
          <div className="p-2.5 rounded-xl bg-[#F3F0D9]/70 flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#527B45] shrink-0" />
            <span className="font-semibold">Ruta de basura en vivo</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F3F0D9]/70 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#527B45] shrink-0" />
            <span className="font-semibold">Reportes con foto y GPS</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F3F0D9]/70 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#527B45] shrink-0" />
            <span className="font-semibold">Reuniones comunitarias</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F3F0D9]/70 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#527B45] shrink-0" />
            <span className="font-semibold">Panel de Control Alcaldía</span>
          </div>
        </div>

        {/* Footer controls */}
        <div className="pt-2 border-t border-gray-100 flex flex-col gap-3">
          <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={e => setDontShowAgain(e.target.checked)}
              className="rounded border-[#A8BE83] text-[#527B45] focus:ring-[#527B45] w-4 h-4"
            />
            <span>No volver a mostrar esta bienvenida automáticamente</span>
          </label>

          <div className="flex gap-2">
            <button
              onClick={() => {
                handleConfirm();
                setScreen('about');
              }}
              className="flex-1 py-2.5 px-3 rounded-xl border border-[#E3DFBA] text-[#254C32] text-xs font-bold hover:bg-[#F3F0D9] transition-colors flex items-center justify-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-[#527B45]" />
              <span>Conoce el Proyecto</span>
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm transition-all"
            >
              Comenzar a Explorar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
