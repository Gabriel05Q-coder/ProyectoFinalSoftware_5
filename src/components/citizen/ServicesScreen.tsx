import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import {
  Trash2,
  Droplets,
  Lightbulb,
  Bus,
  FileText,
  MessageSquare,
  ChevronRight,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  ShoppingBag
} from 'lucide-react';

interface ServicesScreenProps {
  onOpenNotifications: () => void;
  onOpenWaterModal: () => void;
  onOpenLightModal: () => void;
  onOpenTransportModal: () => void;
  onOpenProceduresModal: () => void;
}

export const ServicesScreen: React.FC<ServicesScreenProps> = ({
  onOpenNotifications,
  onOpenWaterModal,
  onOpenLightModal,
  onOpenTransportModal,
  onOpenProceduresModal
}) => {
  const { setScreen, wasteStatus, serviceNotices, setIsChatbotOpen } = useApp();

  const activeWaterNotice = serviceNotices.find(n => n.serviceType === 'agua' && n.status === 'activo');

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        {/* Header Title matching Figma Screen 07 */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
            Panel de Servicios
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5D4E] mt-0.5 leading-relaxed">
            Accede a los servicios municipales en tiempo real. Gestiona trámites, reporta incidencias y mantente informado sobre la infraestructura de tu comunidad.
          </p>
        </div>

        {/* Big Service Card: Recolección de basura matching Figma Screen 07 */}
        <div
          onClick={() => setScreen('waste')}
          className="bg-white rounded-3xl p-5 border border-[#E3DFBA] shadow-card hover:shadow-lg cursor-pointer transition-all active:scale-[0.99] group relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#A8BE83]/30 border border-[#A8BE83] flex items-center justify-center text-[#254C32] shrink-0 group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Trash2 className="w-7 h-7 stroke-[2]" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#527B45] text-white text-[10px] font-black uppercase tracking-wider">
                    {wasteStatus.truckStatus}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32] text-[10px] font-bold">
                    Zona Norte & Centro
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-[#254C32] leading-tight">
                  Recolección de basura
                </h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed max-w-md">
                  Consulta el horario de las rutas y el estado del servicio en tiempo real en tu sector.
                </p>

                <div className="flex items-center gap-2 mt-3 text-[11px] font-semibold text-[#527B45]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Próximo paso: {wasteStatus.nextDate}</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Route radar icon */}
            <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
              <div className="hidden sm:flex flex-col items-end text-right">
                <span className="text-[11px] font-bold text-[#527B45] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#527B45] animate-ping" />
                  Camión en tránsito
                </span>
                <span className="text-[10px] text-gray-400">Ver mapa en vivo</span>
              </div>
              <div className="p-2.5 rounded-full bg-[#F3F0D9] text-[#254C32] group-hover:bg-[#527B45] group-hover:text-white transition-colors ml-auto sm:ml-0">
                <ChevronRight className="w-5 h-5 stroke-[2.4]" />
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Grid of Municipal Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Card: Avisos de Agua matching Figma Screen 07 */}
          <div
            onClick={onOpenWaterModal}
            className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Droplets className="w-5 h-5" />
                </div>
                {activeWaterNotice ? (
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-extrabold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Corte Activo
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Normal
                  </span>
                )}
              </div>

              <h4 className="text-sm font-black text-[#254C32] mb-1">
                Avisos de agua potable
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                Reportes de mantenimiento preventivo, suspensiones y alertas de suministro en tu área local.
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#527B45]">
              <span>Consultar avisos</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Alumbrado Público */}
          <div
            onClick={onOpenLightModal}
            className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32] text-[10px] font-bold">
                  Cuadrillas Activas
                </span>
              </div>

              <h4 className="text-sm font-black text-[#254C32] mb-1">
                Alumbrado Público
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                Mantenimiento de postes, sustitución de bombillas LED y reporte de luminarias dañadas.
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#527B45]">
              <span>Ver estado y reportar</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Transporte Comunitario */}
          <div
            onClick={onOpenTransportModal}
            className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Bus className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32] text-[10px] font-bold">
                  Olá - Natá - Penonomé
                </span>
              </div>

              <h4 className="text-sm font-black text-[#254C32] mb-1">
                Transporte Comunitario
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                Horarios de chivas y microbuses, rutas hacia corregimientos rurales, paradas y tarifas oficiales.
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#527B45]">
              <span>Ver horarios y rutas</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Trámites y Solicitudes con Carrito */}
          <div
            onClick={onOpenProceduresModal}
            className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#A8BE83]/30 text-[#254C32] text-[10px] font-extrabold flex items-center gap-1">
                  <ShoppingBag className="w-3 h-3" /> Trámites en Línea
                </span>
              </div>

              <h4 className="text-sm font-black text-[#254C32] mb-1">
                Trámites y Solicitudes
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                Paz y Salvo municipal, reservas de canchas comunales, kits de reciclaje y permisos.
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#527B45]">
              <span>Iniciar trámite</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Bottom Help Banner matching Figma Screen 07 ("¿No encuentras lo que buscas?") */}
        <div className="bg-[#527B45]/15 border border-[#527B45]/30 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#527B45] text-white flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#254C32]">
                ¿No encuentras lo que buscas?
              </h4>
              <p className="text-xs text-[#4A5D4E] mt-0.5 leading-relaxed">
                Nuestro centro de atención ciudadana y asistente virtual están disponibles para asistirte con cualquier duda o servicio adicional.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsChatbotOpen(true)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#254C32] text-white text-xs font-bold hover:bg-black transition-all shadow-card shrink-0 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-[#A8BE83]" />
            <span>Chat en línea</span>
          </button>
        </div>
      </main>
    </div>
  );
};
