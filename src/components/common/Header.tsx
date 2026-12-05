import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, ShieldCheck, Smartphone, Monitor, ChevronLeft, User as UserIcon, LogIn } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Comunidad Inteligente',
  showBack = false,
  onBack,
  onOpenNotifications
}) => {
  const {
    currentUser,
    isAdmin,
    loginAsAdmin,
    setScreen,
    currentScreen,
    unreadNotificationCount,
    isDeviceFrameView,
    setIsDeviceFrameView
  } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-[#FDFBD4]/95 backdrop-blur-md border-b border-[#E3DFBA]/70 px-4 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center gap-2">
          {showBack ? (
            <button
              onClick={onBack || (() => setScreen('home'))}
              className="p-1.5 -ml-1 text-[#254C32] hover:bg-[#F3F0D9] rounded-full transition-colors active:scale-95"
              aria-label="Regresar"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
            </button>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-[#527B45] flex items-center justify-center text-white font-black text-sm shadow-sm">
              CO
            </div>
          )}
          <div>
            <h1 className="font-bold text-[#254C32] text-lg sm:text-xl leading-tight flex items-center gap-2 tracking-tight">
              {title}
            </h1>
            <p className="text-[11px] text-[#527B45] font-semibold uppercase tracking-wider hidden sm:block">
              Distrito de Olá · Coclé
            </p>
          </div>
        </div>

        {/* Right action icons */}
        <div className="flex items-center gap-2">
          {/* Toggle Device Frame Simulation */}
          <button
            onClick={() => setIsDeviceFrameView(!isDeviceFrameView)}
            className={`hidden md:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${
              isDeviceFrameView
                ? 'bg-[#527B45] text-white border-[#527B45] shadow-sm'
                : 'bg-white text-[#254C32] border-[#E3DFBA] hover:bg-[#F3F0D9]'
            }`}
            title="Alternar entre simulación de celular Figma y pantalla completa"
          >
            {isDeviceFrameView ? (
              <>
                <Monitor className="w-4 h-4" />
                <span>Vista Completa</span>
              </>
            ) : (
              <>
                <Smartphone className="w-4 h-4" />
                <span>Simulador Figma</span>
              </>
            )}
          </button>

          {/* Direct Admin switch button for evaluation */}
          {!isAdmin ? (
            <button
              onClick={loginAsAdmin}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-[#254C32] text-white hover:bg-[#1b3724] transition-all shadow-sm active:scale-95"
              title="Acceder al Panel de Administración Municipal"
            >
              <ShieldCheck className="w-4 h-4 text-[#A8BE83]" />
              <span className="hidden xs:inline">Panel Alcaldía</span>
            </button>
          ) : (
            <button
              onClick={() => setScreen('home')}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-[#527B45] text-white hover:bg-[#436737] transition-all shadow-sm"
              title="Regresar a vista ciudadana"
            >
              <UserIcon className="w-4 h-4" />
              <span>Ver App Ciudadano</span>
            </button>
          )}

          {/* Notifications bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 text-[#254C32] hover:bg-[#F3F0D9] rounded-xl transition-colors active:scale-95"
            aria-label="Notificaciones"
          >
            <Bell className="w-5 h-5 stroke-[2.2]" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#DC3545] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* User Avatar / Profile */}
          {currentUser ? (
            <button
              onClick={() => setScreen('profile')}
              className={`w-8 h-8 rounded-full overflow-hidden border-2 transition-all ${
                currentScreen === 'profile'
                  ? 'border-[#527B45] ring-2 ring-[#527B45]/30'
                  : 'border-white shadow-sm hover:border-[#527B45]'
              }`}
              title="Mi Perfil"
            >
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
            </button>
          ) : (
            <button
              onClick={() => setScreen('login')}
              className="p-1.5 text-[#254C32] hover:bg-[#F3F0D9] rounded-lg text-xs font-bold flex items-center gap-1"
            >
              <LogIn className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
