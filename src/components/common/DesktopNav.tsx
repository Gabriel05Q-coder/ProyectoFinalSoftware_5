import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Home,
  Newspaper,
  Calendar,
  Truck,
  MapPin,
  FileText,
  Gamepad2,
  Users,
  PhoneCall,
  ShoppingBag,
  ShieldCheck,
  Search,
  HelpCircle
} from 'lucide-react';

interface DesktopNavProps {
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
  onOpenFAQ?: () => void;
}

export const DesktopNav: React.FC<DesktopNavProps> = ({
  onOpenCart,
  onOpenSearch,
  onOpenFAQ
}) => {
  const { currentScreen, setScreen, cart, isAdmin, loginAsAdmin } = useApp();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const links = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'news', label: 'Novedades', icon: Newspaper },
    { id: 'meetings', label: 'Reuniones', icon: Calendar },
    { id: 'services', label: 'Servicios', icon: Truck },
    { id: 'report_new', label: 'Reportar', icon: MapPin },
    { id: 'report_map', label: 'Mapa Comunitario', icon: MapPin },
    { id: 'game', label: 'Eco-Trivia Olá', icon: Gamepad2 },
    { id: 'about', label: 'Sobre Nosotros', icon: Users },
    { id: 'contact', label: 'Contacto', icon: PhoneCall },
  ];

  return (
    <nav className="hidden md:block bg-white border-b border-[#E3DFBA] shadow-sm sticky top-[61px] z-20">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Navigation links */}
        <div className="flex items-center space-x-1 lg:space-x-2 overflow-x-auto py-1 scrollbar-none">
          {links.map(link => {
            const Icon = link.icon;
            const isActive = currentScreen === link.id;

            return (
              <button
                key={link.id}
                onClick={() => setScreen(link.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#527B45] text-white shadow-sm'
                    : 'text-[#254C32] hover:bg-[#F3F0D9]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Tools right */}
        <div className="flex items-center space-x-2 pl-2">
          {/* FAQ Modal trigger */}
          <button
            onClick={onOpenFAQ}
            className="p-2 text-[#254C32] hover:bg-[#F3F0D9] rounded-xl transition-colors text-xs font-semibold flex items-center gap-1"
            title="Preguntas Frecuentes (FAQ)"
          >
            <HelpCircle className="w-4 h-4 text-[#527B45]" />
            <span className="hidden xl:inline">Ayuda & FAQ</span>
          </button>

          {/* Global Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3F0D9] text-[#254C32] text-xs font-medium hover:bg-[#EAE5C8] transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-[#527B45]" />
            <span className="hidden lg:inline">Buscar...</span>
          </button>

          {/* Municipal Cart */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#A8BE83]/30 text-[#254C32] text-xs font-bold hover:bg-[#A8BE83]/50 transition-colors"
            title="Carrito de trámites municipales"
          >
            <ShoppingBag className="w-4 h-4 text-[#254C32]" />
            <span className="hidden lg:inline">Trámites</span>
            {cartCount > 0 && (
              <span className="bg-[#527B45] text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Admin shortcut */}
          {!isAdmin && (
            <button
              onClick={loginAsAdmin}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#254C32] text-white text-xs font-bold hover:bg-[#193523] shadow-sm transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#A8BE83]" />
              <span>CMS Alcaldía</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
