import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Newspaper, LayoutGrid, AlertCircle, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { currentScreen, setScreen } = useApp();

  const tabs = [
    {
      id: 'home',
      label: 'Inicio',
      icon: Home
    },
    {
      id: 'news',
      label: 'Novedades',
      icon: Newspaper
    },
    {
      id: 'services',
      label: 'Servicios',
      icon: LayoutGrid
    },
    {
      id: 'report_new',
      label: 'Reportes',
      icon: AlertCircle
    },
    {
      id: 'profile',
      label: 'Perfil',
      icon: User
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#FDFBD4]/95 backdrop-blur-md border-t border-[#E3DFBA] py-1.5 px-3 shadow-[0_-4px_16px_rgba(37,76,50,0.06)] md:hidden">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive =
            currentScreen === tab.id ||
            (tab.id === 'services' && (currentScreen === 'waste' || currentScreen === 'meetings')) ||
            (tab.id === 'report_new' && (currentScreen === 'my_reports' || currentScreen === 'report_map'));

          return (
            <button
              key={tab.id}
              onClick={() => setScreen(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all ${
                isActive
                  ? 'text-[#254C32] font-bold scale-105'
                  : 'text-[#64748B] hover:text-[#254C32] font-medium'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#527B45]/15 text-[#254C32]' : ''
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
              </div>
              <span className={`text-[11px] mt-0.5 tracking-tight ${isActive ? 'font-bold text-[#254C32]' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
