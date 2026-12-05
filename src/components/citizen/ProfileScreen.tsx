import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { EditProfileModal } from './EditProfileModal';
import { SettingsModal } from './SettingsModal';
import {
  User,
  ShieldCheck,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  Shield
} from 'lucide-react';

interface ProfileScreenProps {
  onOpenNotifications: () => void;
  onOpenFAQ: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onOpenNotifications,
  onOpenFAQ
}) => {
  const { currentUser, setScreen, logout, isAdmin, loginAsAdmin } = useApp();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-xl mx-auto px-4 pt-3 space-y-4">
        {/* Profile Card matching Figma Screen 10 */}
        <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card text-center relative overflow-hidden">
          {/* Background decorative accent */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-[#A8BE83]/30 via-[#F3F0D9] to-[#527B45]/20" />

          {/* Avatar with verified badge */}
          <div className="relative w-24 h-24 mx-auto mb-3 mt-4">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={currentUser?.name}
              className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
            />
            <div
              className="absolute bottom-0 right-1 w-7 h-7 bg-[#527B45] text-white rounded-full flex items-center justify-center border-2 border-white shadow-sm"
              title="Ciudadano Verificado de Olá"
            >
              <CheckCircle2 className="w-4 h-4 stroke-[3]" />
            </div>
          </div>

          {/* User details matching Figma */}
          <h2 className="text-xl font-black text-[#254C32]">
            {currentUser?.name || 'Alejandro García'}
          </h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">
            {currentUser?.email || 'alejandro.garcia@comunidad.gob.pa'}
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F0D9] text-[#254C32] text-xs font-bold mt-2">
            <MapPin className="w-3.5 h-3.5 text-[#527B45]" />
            <span>{currentUser?.sector || 'Olá Centro (Cabecera)'}</span>
          </div>
        </div>

        {/* Administration portal card if admin */}
        {!isAdmin && (
          <div className="bg-gradient-to-r from-[#254C32] to-[#1c3825] rounded-2xl p-3.5 text-white shadow-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white/15 text-[#A8BE83]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold">¿Eres funcionario municipal?</h4>
                <p className="text-[11px] text-gray-300">Accede al panel de control y gestión</p>
              </div>
            </div>
            <button
              onClick={loginAsAdmin}
              className="px-3 py-1.5 rounded-xl bg-[#527B45] hover:bg-[#436737] text-white text-xs font-bold transition-all"
            >
              Panel Alcaldía
            </button>
          </div>
        )}

        {/* Menu list matching Figma Screen 10 */}
        <div className="bg-white rounded-3xl p-2 border border-[#E3DFBA] shadow-card divide-y divide-gray-100">
          {/* 1. Mis datos */}
          <button
            onClick={() => setIsEditOpen(true)}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F3F0D9]/50 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#527B45]/10 text-[#527B45] flex items-center justify-center group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-[#254C32] block">Mis datos</span>
                <span className="text-[11px] text-gray-400">Gestiona tu información personal</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#254C32] transition-colors" />
          </button>

          {/* 2. Mis reportes */}
          <button
            onClick={() => setScreen('my_reports')}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F3F0D9]/50 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#527B45]/10 text-[#527B45] flex items-center justify-center group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-[#254C32] block">Mis reportes</span>
                <span className="text-[11px] text-gray-400">Seguimiento de tus solicitudes</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#254C32] transition-colors" />
          </button>

          {/* 3. Notificaciones */}
          <button
            onClick={onOpenNotifications}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F3F0D9]/50 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#527B45]/10 text-[#527B45] flex items-center justify-center group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-[#254C32] block">Notificaciones</span>
                <span className="text-[11px] text-gray-400">Centro de avisos y alertas</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#254C32] transition-colors" />
          </button>

          {/* 4. Configuración */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F3F0D9]/50 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#527B45]/10 text-[#527B45] flex items-center justify-center group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-[#254C32] block">Configuración</span>
                <span className="text-[11px] text-gray-400">Accesibilidad, letra grande y privacidad</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#254C32] transition-colors" />
          </button>

          {/* 5. Ayuda y Soporte */}
          <button
            onClick={onOpenFAQ}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F3F0D9]/50 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#527B45]/10 text-[#527B45] flex items-center justify-center group-hover:bg-[#527B45] group-hover:text-white transition-colors">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-[#254C32] block">Ayuda y Soporte</span>
                <span className="text-[11px] text-gray-400">Preguntas frecuentes y contacto</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#254C32] transition-colors" />
          </button>

          {/* 6. Cerrar sesión matching Figma Screen 10 (en rojo) */}
          <button
            onClick={logout}
            className="w-full p-3.5 flex items-center justify-between hover:bg-rose-50 rounded-2xl transition-colors group text-left text-[#DC3545]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-[#DC3545] flex items-center justify-center group-hover:bg-[#DC3545] group-hover:text-white transition-colors">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black block">Cerrar sesión</span>
                <span className="text-[11px] text-rose-400">Finalizar sesión actual</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-rose-300 group-hover:text-[#DC3545] transition-colors" />
          </button>
        </div>
      </main>

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};
