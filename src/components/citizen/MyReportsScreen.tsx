import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { ReportDetailModal } from './ReportDetailModal';
import { CitizenReport, ReportStatus } from '../../types';
import {
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Filter,
  MapPin,
  Camera,
  Calendar
} from 'lucide-react';

interface MyReportsScreenProps {
  onOpenNotifications: () => void;
}

export const MyReportsScreen: React.FC<MyReportsScreenProps> = ({ onOpenNotifications }) => {
  const { reports, selectedReport, setSelectedReport, setScreen, currentUser } = useApp();
  const [filter, setFilter] = useState<'todos' | ReportStatus>('todos');

  const filteredReports = reports.filter(r => {
    if (filter === 'todos') return true;
    return r.status === filter;
  });

  const getStatusBadge = (status: ReportStatus) => {
    switch (status) {
      case 'pendiente':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3 h-3" /> Pendiente
          </span>
        );
      case 'en_proceso':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> En Proceso
          </span>
        );
      case 'resuelto':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Resuelto
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        showBack
        onBack={() => setScreen('report_new')}
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-3xl mx-auto px-4 pt-3 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
              Mis Reportes Comunitarios
            </h2>
            <p className="text-xs text-[#4A5D4E] mt-0.5">
              Seguimiento y estado de atención en tiempo real de tus solicitudes.
            </p>
          </div>

          <button
            onClick={() => setScreen('report_new')}
            className="px-3.5 py-2 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Reporte</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setFilter('todos')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              filter === 'todos'
                ? 'bg-[#527B45] text-white shadow-xs'
                : 'bg-white text-[#254C32] border border-[#E3DFBA] hover:bg-[#F3F0D9]'
            }`}
          >
            Todos ({reports.length})
          </button>
          <button
            onClick={() => setFilter('pendiente')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              filter === 'pendiente'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-[#254C32] border border-[#E3DFBA] hover:bg-[#F3F0D9]'
            }`}
          >
            Pendientes ({reports.filter(r => r.status === 'pendiente').length})
          </button>
          <button
            onClick={() => setFilter('en_proceso')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              filter === 'en_proceso'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-[#254C32] border border-[#E3DFBA] hover:bg-[#F3F0D9]'
            }`}
          >
            En Proceso ({reports.filter(r => r.status === 'en_proceso').length})
          </button>
          <button
            onClick={() => setFilter('resuelto')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              filter === 'resuelto'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white text-[#254C32] border border-[#E3DFBA] hover:bg-[#F3F0D9]'
            }`}
          >
            Resueltos ({reports.filter(r => r.status === 'resuelto').length})
          </button>
        </div>

        {/* List of Reports */}
        <div className="space-y-3">
          {filteredReports.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-[#E3DFBA] text-gray-400">
              <AlertTriangle className="w-12 h-12 mx-auto mb-2 opacity-30 text-amber-500" />
              <p className="text-sm font-bold text-gray-600">No hay reportes en esta categoría</p>
              <button
                onClick={() => setScreen('report_new')}
                className="mt-3 text-xs font-bold text-[#527B45] hover:underline"
              >
                Crear tu primer reporte comunitario
              </button>
            </div>
          ) : (
            filteredReports.map(rep => (
              <div
                key={rep.id}
                onClick={() => setSelectedReport(rep)}
                className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex items-start gap-3.5 group"
              >
                {/* Thumbnail */}
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={rep.photoUrl}
                    alt={rep.type}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-mono text-[10px] font-black text-gray-400">
                      {rep.code}
                    </span>
                    {getStatusBadge(rep.status)}
                  </div>

                  <h4 className="text-xs sm:text-sm font-black text-[#254C32] truncate group-hover:text-[#527B45] transition-colors">
                    {rep.type}
                  </h4>

                  <p className="text-[11px] text-gray-600 line-clamp-1 mt-0.5">
                    {rep.description}
                  </p>

                  <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-400 font-medium">
                    <span className="flex items-center gap-1 truncate max-w-[150px] sm:max-w-none">
                      <MapPin className="w-3 h-3 text-[#527B45]" /> {rep.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {rep.createdAt}
                    </span>
                  </div>
                </div>

                <div className="self-center p-1.5 rounded-full text-gray-300 group-hover:text-[#254C32] group-hover:bg-[#F3F0D9] transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Detail Modal */}
      {selectedReport && (
        <ReportDetailModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  );
};
