import React from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft } from 'lucide-react';

export const OptionScreen: React.FC = () => {
  const { setScreen, loginAsCitizen } = useApp();

  return (
    <div className="min-h-screen bg-[#FDFBD4] flex flex-col justify-between p-6 max-w-md mx-auto relative select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setScreen('welcome')}
          className="p-1.5 -ml-1 text-[#254C32] hover:bg-[#F3F0D9] rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-xs text-[#527B45] font-semibold">Elegir opcion 02</span>
      </div>

      {/* Content matching Figma Screen 2 */}
      <div className="my-auto py-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[#527B45] block mb-2">
          Comunidad Inteligente
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#254C32] leading-tight mb-4">
          Bienvenido a tu portal ciudadano
        </h2>
        <p className="text-xs sm:text-sm text-[#4A5D4E] leading-relaxed max-w-xs mx-auto">
          Conectamos vecinos y servicios municipales para construir juntos una ciudad más eficiente, transparente y participativa.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3 pb-6">
        <button
          onClick={() => setScreen('login')}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#527B45] text-white font-bold text-sm hover:bg-[#436737] active:scale-98 transition-all shadow-card"
        >
          Iniciar sesión
        </button>

        <button
          onClick={() => setScreen('register')}
          className="w-full py-3.5 px-6 rounded-2xl bg-white text-[#254C32] font-bold text-sm hover:bg-[#F3F0D9] border border-[#E3DFBA] active:scale-98 transition-all shadow-sm"
        >
          Crear cuenta
        </button>

        {/* Divider */}
        <div className="relative py-3 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E3DFBA]" />
          </div>
          <span className="relative bg-[#FDFBD4] px-3 text-[11px] text-gray-500 font-medium">
            o continúa con
          </span>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={loginAsCitizen}
            className="py-2.5 px-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-gray-50 flex items-center justify-center gap-2 shadow-xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.4l3.7 2.9C6.5 7.4 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.7c-.2-.7-.4-1.5-.4-2.4s.2-1.7.4-2.4L1.9 7C.7 9.4 0 10.6 0 12.3s.7 2.9 1.9 5.3l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 17C3.7 20.9 7.5 23.5 12 23.5z"
              />
            </svg>
            <span>Google</span>
          </button>

          <button
            onClick={loginAsCitizen}
            className="py-2.5 px-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-gray-50 flex items-center justify-center gap-2 shadow-xs"
          >
            <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>Facebook</span>
          </button>
        </div>

        <p className="text-[10px] text-gray-500 text-center pt-2">
          Al continuar, aceptas nuestros Términos de Servicio y Privacidad.
        </p>
      </div>
    </div>
  );
};
