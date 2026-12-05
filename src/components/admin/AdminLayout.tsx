import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Newspaper,
  Calendar,
  Truck,
  Droplets,
  AlertTriangle,
  Users,
  Bell,
  ArrowLeft,
  ShieldCheck,
  Menu,
  X,
  Building2,
  FileText
} from 'lucide-react';

interface AdminLayoutProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  children
}) => {
  const { currentUser, setScreen, reports, news, notifications } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pendingReportsCount = reports.filter(r => r.status === 'pendiente').length;

  const menuItems = [
    { id: 'dashboard', label: 'Panel de Control', icon: LayoutDashboard },
    { id: 'news', label: 'Gestión de Noticias (CMS)', icon: Newspaper },
    { id: 'meetings', label: 'Gestión de Reuniones', icon: Calendar },
    { id: 'waste', label: 'Recolección y Camión', icon: Truck },
    { id: 'services', label: 'Avisos y Servicios', icon: Droplets },
    {
      id: 'reports',
      label: 'Reportes Ciudadanos',
      icon: AlertTriangle,
      badge: pendingReportsCount > 0 ? pendingReportsCount : undefined
    },
    { id: 'notifications', label: 'Alertas y Notificaciones', icon: Bell },
    { id: 'users', label: 'Padrón de Usuarios', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F0] flex flex-col md:flex-row text-[#254C32] select-none">
      {/* Mobile Top Header for Admin */}
      <div className="md:hidden bg-[#254C32] text-white p-3.5 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#527B45] text-white flex items-center justify-center font-bold text-xs">
            AL
          </div>
          <div>
            <h1 className="text-xs font-black uppercase tracking-wider">
              Panel Administrativo
            </h1>
            <p className="text-[10px] text-gray-300">Municipio de Olá · Coclé</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setScreen('home')}
            className="px-2.5 py-1 rounded-lg bg-[#527B45] text-white text-[11px] font-bold flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ver App</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-white hover:bg-white/10 rounded-lg"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Admin Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-[#254C32] text-white p-5 flex flex-col justify-between z-30 transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } shadow-xl border-r border-[#183321]`}
      >
        <div className="space-y-6">
          {/* Municipal Emblem and Title */}
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#527B45] text-white flex items-center justify-center font-black text-sm shadow-sm">
              🏛
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight leading-tight uppercase">
                Alcaldía de Olá
              </h2>
              <span className="text-[10px] text-[#A8BE83] font-bold uppercase tracking-wider block">
                Panel Central 2026
              </span>
            </div>
          </div>

          {/* User badge */}
          <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#527B45] text-white flex items-center justify-center text-xs font-bold shrink-0">
              MC
            </div>
            <div className="min-w-0">
              <span className="text-xs font-black block truncate">
                {currentUser?.name || 'Administrador Municipal'}
              </span>
              <span className="text-[10px] text-[#A8BE83] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Sesión Funcionaria</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-[#527B45] text-white shadow-sm'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#A8BE83]" />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#DC3545] text-white text-[10px] font-black">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Shortcut to Citizen Portal */}
        <div className="pt-4 border-t border-white/10">
          <button
            onClick={() => setScreen('home')}
            className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 text-[#A8BE83]" />
            <span>Volver a App Ciudadano</span>
          </button>
          <span className="text-[10px] text-gray-400 text-center block mt-2">
            Sistema Comunitario Digital v1.0
          </span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  );
};
