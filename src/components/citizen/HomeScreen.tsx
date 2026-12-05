import React from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { AlertBanner } from '../common/AlertBanner';
import { ImageSlider } from '../common/ImageSlider';
import {
  Trash2,
  ChevronRight,
  Newspaper,
  Calendar,
  MapPin,
  Flag,
  ArrowRight,
  Sparkles,
  Gamepad2,
  Building2,
  Clock
} from 'lucide-react';

interface HomeScreenProps {
  onOpenNotifications: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenNotifications }) => {
  const { currentUser, setScreen, news, wasteStatus, setSelectedNews } = useApp();

  const userName = currentUser?.name ? currentUser.name.split(' ')[0] : 'Gabriel';

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      {/* Top Header matching Figma Screen 04 */}
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        {/* Welcome Greeting */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[11px] font-semibold text-[#527B45] uppercase tracking-wider">
              Distrito de Olá
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
              Bienvenido(a), {userName}
            </h2>
          </div>
          <button
            onClick={() => setScreen('profile')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-[#F3F0D9] shadow-xs"
          >
            <span>Mi Corregimiento:</span>
            <span className="text-[#527B45]">{currentUser?.sector?.split(' ')[0] || 'Olá'}</span>
          </button>
        </div>

        {/* Alert Banner from Figma Screen 04 */}
        <AlertBanner />

        {/* Desktop/Tablet Image Slider */}
        <div className="hidden sm:block">
          <ImageSlider />
        </div>

        {/* Next Waste Collection Card matching Figma Screen 04 */}
        <div
          onClick={() => setScreen('waste')}
          className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all active:scale-[0.99] group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#A8BE83]/30 border border-[#A8BE83] flex items-center justify-center text-[#254C32] shrink-0 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Trash2 className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Próxima recolección
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-[#254C32] leading-snug">
                  {wasteStatus.nextDate}
                </h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#527B45] bg-[#527B45]/10 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#527B45]" />
                    {wasteStatus.wasteType}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-2 rounded-full text-gray-400 group-hover:text-[#254C32] group-hover:bg-[#F3F0D9] transition-colors">
              <ChevronRight className="w-5 h-5 stroke-[2.2]" />
            </div>
          </div>
        </div>

        {/* 4 Quick Access Icons in Grid matching Figma Screen 04 */}
        <div>
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
            {/* 1. Novedades */}
            <button
              onClick={() => setScreen('news')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-[#E3DFBA] shadow-card hover:border-[#527B45] hover:bg-[#F3F0D9]/50 transition-all active:scale-95 group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#527B45]/10 flex items-center justify-center text-[#527B45] mb-1.5 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Newspaper className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-[#254C32] tracking-tight">
                Novedades
              </span>
            </button>

            {/* 2. Reuniones */}
            <button
              onClick={() => setScreen('meetings')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-[#E3DFBA] shadow-card hover:border-[#527B45] hover:bg-[#F3F0D9]/50 transition-all active:scale-95 group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#527B45]/10 flex items-center justify-center text-[#527B45] mb-1.5 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Calendar className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-[#254C32] tracking-tight">
                Reuniones
              </span>
            </button>

            {/* 3. Mapa */}
            <button
              onClick={() => setScreen('report_map')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-[#E3DFBA] shadow-card hover:border-[#527B45] hover:bg-[#F3F0D9]/50 transition-all active:scale-95 group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#527B45]/10 flex items-center justify-center text-[#527B45] mb-1.5 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <MapPin className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-[#254C32] tracking-tight">
                Mapa
              </span>
            </button>

            {/* 4. Reportes */}
            <button
              onClick={() => setScreen('report_new')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-[#E3DFBA] shadow-card hover:border-[#527B45] hover:bg-[#F3F0D9]/50 transition-all active:scale-95 group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#527B45]/10 flex items-center justify-center text-[#527B45] mb-1.5 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Flag className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-[#254C32] tracking-tight">
                Reportes
              </span>
            </button>
          </div>
        </div>

        {/* Extra Interactive Cards (Eco-Trivia UTP & Trámites) */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div
            onClick={() => setScreen('game')}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-[#A8BE83]/30 to-[#F3F0D9] border border-[#A8BE83] shadow-card cursor-pointer hover:shadow-md transition-all flex items-center gap-3"
          >
            <div className="p-2.5 rounded-xl bg-[#527B45] text-white shrink-0">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#527B45] uppercase tracking-wider">
                Juego Educativo
              </span>
              <h4 className="text-xs font-extrabold text-[#254C32] leading-tight">
                Eco-Trivia Olá
              </h4>
            </div>
          </div>

          <div
            onClick={() => setScreen('services')}
            className="p-3.5 rounded-2xl bg-white border border-[#E3DFBA] shadow-card cursor-pointer hover:shadow-md transition-all flex items-center gap-3"
          >
            <div className="p-2.5 rounded-xl bg-[#254C32] text-white shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#527B45] uppercase tracking-wider">
                Servicios Públicos
              </span>
              <h4 className="text-xs font-extrabold text-[#254C32] leading-tight">
                Agua, Luz y Rutas
              </h4>
            </div>
          </div>
        </div>

        {/* Section: "Noticias recientes" matching Figma Screen 04 */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-extrabold text-[#254C32] tracking-tight">
              Noticias recientes
            </h3>
            <button
              onClick={() => setScreen('news')}
              className="text-xs font-extrabold text-[#527B45] hover:underline uppercase tracking-wider"
            >
              VER TODO
            </button>
          </div>

          {/* Cards List matching Figma */}
          <div className="space-y-3">
            {news.slice(0, 3).map(item => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedNews(item);
                  setScreen('news');
                }}
                className="bg-white rounded-2xl p-3 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex items-center gap-3.5 group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0 pr-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32]">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#254C32] leading-snug line-clamp-1 group-hover:text-[#527B45] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
