import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

export const WelcomeScreen: React.FC = () => {
  const { setScreen, loginAsGuest, loginAsAdmin } = useApp();

  return (
    <div className="min-h-screen bg-[#FDFBD4] flex flex-col justify-between p-6 max-w-md mx-auto text-center relative overflow-hidden select-none">
      {/* Background organic shape */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-96 bg-gradient-to-b from-[#A8BE83]/20 via-[#F3F0D9]/40 to-transparent rounded-b-[100%] pointer-events-none" />

      {/* Screen Title Tag */}
      <div className="pt-2 z-10 flex justify-between items-center text-xs text-[#527B45] font-semibold">
        <span>Bienvenida 01</span>
        <button
          onClick={loginAsAdmin}
          className="text-[11px] bg-[#254C32] text-white px-2 py-0.5 rounded-full hover:bg-black transition-colors"
        >
          Acceso Alcaldía
        </button>
      </div>

      {/* Center Illustration & Branding (Figma Screen 1) */}
      <div className="my-auto z-10 py-6 flex flex-col items-center">
        {/* Emblem illustration */}
        <div className="relative w-56 h-56 mb-6 flex items-center justify-center">
          {/* Subtle sun */}
          <div className="absolute top-4 right-10 w-16 h-16 rounded-full bg-[#E69526]/20 blur-sm" />
          
          {/* Mountain / Hills SVG */}
          <svg viewBox="0 0 240 200" className="w-full h-full drop-shadow-md">
            {/* Hills */}
            <path
              d="M10,170 Q70,70 140,170 Q180,110 230,170 L230,195 L10,195 Z"
              fill="#A8BE83"
              opacity="0.85"
            />
            {/* Foreground hill with church */}
            <path
              d="M0,185 Q80,120 160,185 Q195,150 240,185 L240,200 L0,200 Z"
              fill="#527B45"
            />
            {/* Rural Church / Chapel of Olá */}
            <rect x="135" y="115" width="34" height="45" rx="3" fill="#FFFFFF" />
            <path d="M130,115 L152,80 L174,115 Z" fill="#254C32" />
            <rect x="148" y="65" width="8" height="20" fill="#254C32" />
            {/* Bell tower arch */}
            <path d="M147,130 Q152,122 157,130 L157,145 L147,145 Z" fill="#254C32" />
            {/* Cross */}
            <line x1="152" y1="56" x2="152" y2="66" stroke="#254C32" strokeWidth="2.5" />
            <line x1="147" y1="60" x2="157" y2="60" stroke="#254C32" strokeWidth="2.5" />

            {/* Tree */}
            <circle cx="85" cy="125" r="24" fill="#254C32" />
            <circle cx="68" cy="135" r="18" fill="#527B45" />
            <rect x="82" y="145" width="7" height="25" fill="#5D4037" />

            {/* Park bench */}
            <rect x="25" y="165" width="28" height="3" fill="#254C32" />
            <line x1="28" y1="168" x2="28" y2="178" stroke="#254C32" strokeWidth="2" />
            <line x1="50" y1="168" x2="50" y2="178" stroke="#254C32" strokeWidth="2" />

            {/* Birds */}
            <path d="M190,65 Q195,60 200,65 Q205,60 210,65" stroke="#254C32" strokeWidth="1.8" fill="none" />
            <path d="M205,50 Q208,46 212,50 Q216,46 220,50" stroke="#254C32" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* Brand Name Typography */}
        <h1 className="text-3xl font-black text-[#254C32] tracking-wider uppercase mb-1">
          CONECTADOS
        </h1>
        <div className="flex items-center gap-2 mb-4">
          <div className="h-[1.5px] w-6 bg-[#527B45]" />
          <span className="text-sm font-extrabold tracking-widest text-[#527B45] uppercase">
            DISTRITO OLÁ
          </span>
          <div className="h-[1.5px] w-6 bg-[#527B45]" />
        </div>

        {/* Slogan from Figma */}
        <p className="text-xs sm:text-sm text-[#4A5D4E] font-medium leading-relaxed max-w-xs px-2">
          Accede a noticias locales y reportes comunitarios en un solo lugar. Su voz es el motor de nuestro progreso.
        </p>
      </div>

      {/* Buttons (Figma Screen 1) */}
      <div className="space-y-3 pb-4 z-10">
        <button
          onClick={() => setScreen('option')}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#254C32] text-white font-bold text-sm hover:bg-[#1b3724] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-card"
        >
          <span>Iniciar sesión</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={loginAsGuest}
          className="w-full py-3 px-6 rounded-2xl bg-[#F3F0D9] text-[#254C32] font-semibold text-xs hover:bg-[#EAE5C8] border border-[#E3DFBA] active:scale-98 transition-all flex items-center justify-center gap-2"
        >
          <UserCheck className="w-4 h-4 text-[#527B45]" />
          <span>Continuar como invitado</span>
        </button>
      </div>
    </div>
  );
};
