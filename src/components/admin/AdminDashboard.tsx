import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Newspaper,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Users,
  TrendingUp,
  Truck,
  Plus,
  ArrowRight,
  ShieldCheck,
  Activity
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigateTab: (tab: string) => void;
  onOpenCreateNews: () => void;
  onOpenCreateMeeting: () => void;
  onOpenBroadcastAlert: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onNavigateTab,
  onOpenCreateNews,
  onOpenCreateMeeting,
  onOpenBroadcastAlert
}) => {
  const { news, meetings, reports, wasteStatus, serviceNotices, notifications } = useApp();

  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'pendiente').length;
  const inProcessReports = reports.filter(r => r.status === 'en_proceso').length;
  const resolvedReports = reports.filter(r => r.status === 'resuelto').length;
  const resolutionRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* Top Banner and Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Administración Municipal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Panel de Control General
          </h1>
          <p className="text-xs text-gray-500">
            Resumen en tiempo real de operaciones, servicios e incidencias en el Distrito de Olá.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenCreateNews}
            className="px-3.5 py-2 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publicar Noticia</span>
          </button>

          <button
            onClick={onOpenCreateMeeting}
            className="px-3.5 py-2 rounded-xl bg-[#254C32] text-white text-xs font-bold hover:bg-black shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Convocar Reunión</span>
          </button>

          <button
            onClick={onOpenBroadcastAlert}
            className="px-3.5 py-2 rounded-xl bg-[#DC3545] text-white text-xs font-bold hover:bg-rose-700 shadow-sm flex items-center gap-1.5 transition-all"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Emitir Alerta Urgente</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards Grid (Section 5 Dashboard) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total News */}
        <div
          onClick={() => onNavigateTab('news')}
          className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200 shadow-xs hover:shadow-md cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-400">Noticias Publicadas</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-[#527B45]">
              <Newspaper className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#254C32]">
            {news.filter(n => n.status === 'published').length}
          </span>
          <div className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
            <span>{news.length} total en CMS</span>
          </div>
        </div>

        {/* Meetings */}
        <div
          onClick={() => onNavigateTab('meetings')}
          className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200 shadow-xs hover:shadow-md cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-400">Reuniones Activas</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#254C32]">
            {meetings.filter(m => m.status === 'programada').length}
          </span>
          <div className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
            <span>Asamblea y comités</span>
          </div>
        </div>

        {/* Total Reports */}
        <div
          onClick={() => onNavigateTab('reports')}
          className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200 shadow-xs hover:shadow-md cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-400">Reportes Recibidos</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#254C32]">
            {totalReports}
          </span>
          <div className="text-[11px] text-amber-700 font-bold mt-1 flex items-center gap-1">
            <span>{pendingReports} pendientes de atención</span>
          </div>
        </div>

        {/* Resolution Rate */}
        <div
          onClick={() => onNavigateTab('reports')}
          className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200 shadow-xs hover:shadow-md cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-400">Tasa de Resolución</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-[#527B45]">
            {resolutionRate}%
          </span>
          <div className="text-[11px] text-emerald-700 font-bold mt-1 flex items-center gap-1">
            <span>{resolvedReports} reportes resueltos</span>
          </div>
        </div>
      </div>

      {/* Progress & Category Distribution Chart Box */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Reports Status Progress */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider">
              Estado de Incidencias Ciudadanas
            </h3>
            <button
              onClick={() => onNavigateTab('reports')}
              className="text-xs font-bold text-[#527B45] hover:underline"
            >
              Gestionar Reportes →
            </button>
          </div>

          {/* Graphical Progress Bar */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1 text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Resueltos ({resolvedReports})
                </span>
                <span>{totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${totalReports > 0 ? (resolvedReports / totalReports) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1 text-blue-800">
                  <Activity className="w-3.5 h-3.5 text-blue-600" /> En Proceso ({inProcessReports})
                </span>
                <span>{totalReports > 0 ? Math.round((inProcessReports / totalReports) * 100) : 0}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${totalReports > 0 ? (inProcessReports / totalReports) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1 text-amber-800">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> Pendientes ({pendingReports})
                </span>
                <span>{totalReports > 0 ? Math.round((pendingReports / totalReports) * 100) : 0}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${totalReports > 0 ? (pendingReports / totalReports) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>

          {/* Corregimientos breakdown */}
          <div className="pt-2 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-2xl bg-gray-50">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Olá Centro</span>
              <strong className="text-sm font-black text-[#254C32]">3 Reportes</strong>
            </div>
            <div className="p-2.5 rounded-2xl bg-gray-50">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Los Picachos</span>
              <strong className="text-sm font-black text-[#254C32]">1 Reporte</strong>
            </div>
            <div className="p-2.5 rounded-2xl bg-gray-50">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">La Pava / Copé</span>
              <strong className="text-sm font-black text-[#254C32]">0 Reportes</strong>
            </div>
          </div>
        </div>

        {/* Live Waste Truck & Services status */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-4">
          <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider">
            Estado Operativo en Vivo
          </h3>

          <div className="p-4 rounded-2xl bg-[#FDFBD4]/60 border border-[#E3DFBA] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-600">Camión Recolector:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#527B45] text-white text-[10px] font-black uppercase">
                {wasteStatus.truckStatus}
              </span>
            </div>
            <p className="text-xs text-[#254C32] font-semibold">
              {wasteStatus.truckLocation.street}
            </p>
            <button
              onClick={() => onNavigateTab('waste')}
              className="text-[11px] font-bold text-[#527B45] hover:underline block pt-1"
            >
              Cambiar estado del camión →
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-1.5">
            <span className="text-xs font-bold text-blue-900 block">
              Avisos de Agua y Servicios:
            </span>
            <p className="text-xs text-blue-800">
              {serviceNotices.length} avisos activos para la comunidad.
            </p>
            <button
              onClick={() => onNavigateTab('services')}
              className="text-[11px] font-bold text-blue-600 hover:underline block pt-1"
            >
              Gestionar avisos de corte →
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-3">
        <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider">
          Registro de Actividad Reciente (Auditoría)
        </h3>

        <div className="divide-y divide-gray-100">
          {notifications.slice(0, 5).map(item => (
            <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#527B45]" />
                <div>
                  <strong className="text-[#254C32] block">{item.title}</strong>
                  <span className="text-[11px] text-gray-500">{item.message}</span>
                </div>
              </div>
              <span className="text-[11px] text-gray-400 font-mono whitespace-nowrap pl-2">
                {item.date} {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
