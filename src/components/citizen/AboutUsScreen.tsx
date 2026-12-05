import React from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { Users, Target, Compass, Award, Shield, CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react';

interface AboutUsScreenProps {
  onOpenNotifications: () => void;
}

export const AboutUsScreen: React.FC<AboutUsScreenProps> = ({ onOpenNotifications }) => {
  const { setScreen } = useApp();

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        showBack
        onBack={() => setScreen('home')}
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-5xl mx-auto px-4 pt-3 space-y-6">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#254C32] to-[#162e1e] p-6 sm:p-10 text-white shadow-card">
          <div className="max-w-2xl relative z-10 space-y-3">
            <span className="px-3 py-1 rounded-full bg-[#527B45] text-white text-[11px] font-black uppercase tracking-wider inline-block">
              Proyecto de Extensión e Innovación Tecnológica
            </span>
            <h1 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight">
              Sistema Comunitario Digital – Distrito de Olá
            </h1>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              Plataforma web comunitaria desarrollada en el marco del curso de Desarrollo de Software V, Facultad de Ingeniería de Sistemas Computacionales de la Universidad Tecnológica de Panamá (UTP), orientada a digitalizar la comunicación y gestión de servicios ciudadanos en Coclé.
            </p>
          </div>
        </div>

        {/* CSS GRID LAYOUT REQUIREMENT (Section 3.4 UTP) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Misión Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#527B45]/15 text-[#527B45] flex items-center justify-center">
                <Compass className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h3 className="text-lg font-black text-[#254C32]">Misión</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Facilitar y democratizar el acceso a la información y los servicios públicos del Distrito de Olá mediante una plataforma web accesible, responsiva y en tiempo real, empoderando a la ciudadanía para participar activamente en la mejora de su entorno y entorno comunal.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-[#527B45]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Transparencia y Participación Ciudadana</span>
            </div>
          </div>

          {/* Visión Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#527B45]/15 text-[#527B45] flex items-center justify-center">
                <Target className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h3 className="text-lg font-black text-[#254C32]">Visión</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Convertir al Distrito de Olá en un modelo de Municipio Inteligente en la provincia de Coclé y a nivel nacional, donde la tecnología fortalezca el tejido social, optimice los recursos comunitarios y promueva el desarrollo sostenible.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-[#527B45]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Innovación y Gobernanza Digital</span>
            </div>
          </div>
        </div>

        {/* Objetivos del Proyecto Card (CSS Grid) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card">
          <h3 className="text-lg font-black text-[#254C32] mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#527B45]" />
            <span>Objetivos Estratégicos de la Plataforma</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-[#FDFBD4]/50 border border-[#E3DFBA] space-y-1.5">
              <span className="w-6 h-6 rounded-full bg-[#527B45] text-white font-black text-[11px] flex items-center justify-center mb-1">
                1
              </span>
              <h4 className="font-extrabold text-[#254C32]">Centralización Informativa</h4>
              <p className="text-gray-600 leading-relaxed">
                Difundir novedades, suspensiones de agua, horarios de basura y comunicados oficiales en un portal unificado.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFBD4]/50 border border-[#E3DFBA] space-y-1.5">
              <span className="w-6 h-6 rounded-full bg-[#527B45] text-white font-black text-[11px] flex items-center justify-center mb-1">
                2
              </span>
              <h4 className="font-extrabold text-[#254C32]">Reportes Georreferenciados</h4>
              <p className="text-gray-600 leading-relaxed">
                Permitir a los vecinos documentar incidencias viales o fallas de alumbrado con foto y coordenadas GPS.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFBD4]/50 border border-[#E3DFBA] space-y-1.5">
              <span className="w-6 h-6 rounded-full bg-[#527B45] text-white font-black text-[11px] flex items-center justify-center mb-1">
                3
              </span>
              <h4 className="font-extrabold text-[#254C32]">Gestión Administrativa CMS</h4>
              <p className="text-gray-600 leading-relaxed">
                Dotar a los funcionarios de un panel administrativo intuitivo para actualizar contenidos y resolver solicitudes.
              </p>
            </div>
          </div>
        </div>

        {/* Integrantes del Equipo de Desarrollo (UTP Requirement) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#254C32] text-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                  Equipo de Investigación y Desarrollo
                </h3>
                <p className="text-[11px] text-gray-500">
                  Universidad Tecnológica de Panamá · Centro Regional de Coclé · Grupo 6LS121
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#527B45] text-white font-bold flex items-center justify-center text-sm shadow-xs">
                DS
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#254C32]">
                  Desarrolladores Proyecto Semestral
                </h4>
                <p className="text-[11px] text-[#527B45] font-semibold">
                  Facultad de Ingeniería de Sistemas Computacionales
                </p>
                <p className="text-[10px] text-gray-400">
                  Desarrollo de Software V · Facilitadora: Prof. Celisbeth Martínez
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#254C32] text-white font-bold flex items-center justify-center text-sm shadow-xs">
                OL
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#254C32]">
                  Comunidad Beneficiaria
                </h4>
                <p className="text-[11px] text-[#527B45] font-semibold">
                  Distrito de Olá, Provincia de Coclé
                </p>
                <p className="text-[10px] text-gray-400">
                  Corregimientos: Olá Cabecera, El Copé, El Palmar, El Picacho, La Pava
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
