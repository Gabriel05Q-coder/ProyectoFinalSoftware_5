import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CitizenReport, ReportStatus } from '../../types';
import {
  AlertTriangle,
  Clock,
  CheckCircle2,
  MapPin,
  Calendar,
  User,
  MessageSquare,
  Search,
  Filter,
  Check,
  Send,
  X
} from 'lucide-react';

export const AdminReports: React.FC = () => {
  const { reports, updateReportStatus } = useApp();
  const [filter, setFilter] = useState<'todos' | ReportStatus>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<CitizenReport | null>(null);
  const [newStatus, setNewStatus] = useState<ReportStatus>('pendiente');
  const [comment, setComment] = useState('');

  const filtered = reports.filter(r => {
    const matchesFilter = filter === 'todos' || r.status === filter;
    const matchesSearch =
      r.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.citizenName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleOpenReport = (rep: CitizenReport) => {
    setSelectedReport(rep);
    setNewStatus(rep.status);
    setComment('');
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;

    updateReportStatus(selectedReport.id, newStatus, comment);
    setSelectedReport(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Atención a Incidencias
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Gestión de Reportes Ciudadanos
          </h1>
          <p className="text-xs text-gray-500">
            Revisa fotografías, coordenadas GPS, cambia estados y añade notas de cuadrilla que ve el ciudadano.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {(['todos', 'pendiente', 'en_proceso', 'resuelto'] as const).map(st => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filter === st
                  ? 'bg-[#527B45] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {st === 'todos'
                ? `Todos (${reports.length})`
                : st === 'pendiente'
                ? `Pendientes (${reports.filter(r => r.status === 'pendiente').length})`
                : st === 'en_proceso'
                ? `En Proceso (${reports.filter(r => r.status === 'en_proceso').length})`
                : `Resueltos (${reports.filter(r => r.status === 'resuelto').length})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar por código, tipo o sector..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#527B45]"
          />
        </div>
      </div>

      {/* Table of Reports */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="p-4">Folio / Foto</th>
                <th className="p-4">Incidencia y Detalle</th>
                <th className="p-4">Ubicación</th>
                <th className="p-4">Ciudadano</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(report => (
                <tr key={report.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={report.photoUrl}
                        alt={report.type}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 bg-gray-100"
                      />
                      <span className="font-mono font-black text-[#254C32]">
                        {report.code}
                      </span>
                    </div>
                  </td>

                  <td className="p-4 max-w-xs">
                    <strong className="text-[#254C32] font-black block">
                      {report.type}
                    </strong>
                    <p className="text-[11px] text-gray-500 line-clamp-1">
                      {report.description}
                    </p>
                  </td>

                  <td className="p-4 text-gray-600 text-[11px] max-w-xs truncate">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#527B45] shrink-0" />
                      <span className="truncate">{report.location}</span>
                    </div>
                  </td>

                  <td className="p-4 text-[11px] text-gray-600">
                    <span className="font-bold text-[#254C32] block">{report.citizenName}</span>
                    <span className="text-gray-400">{report.citizenPhone}</span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        report.status === 'resuelto'
                          ? 'bg-emerald-100 text-emerald-800'
                          : report.status === 'en_proceso'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {report.status === 'resuelto'
                        ? 'Resuelto'
                        : report.status === 'en_proceso'
                        ? 'En Proceso'
                        : 'Pendiente'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleOpenReport(report)}
                      className="px-3 py-1.5 rounded-xl bg-[#527B45] text-white font-bold hover:bg-[#436737] shadow-2xs"
                    >
                      Inspeccionar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect & Update Report Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-modal border border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-black text-[#527B45]">
                  {selectedReport.code}
                </span>
                <h3 className="text-base font-black text-[#254C32]">
                  {selectedReport.type}
                </h3>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-1.5 text-gray-400 hover:text-black rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
              {/* Photo */}
              <div className="h-44 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={selectedReport.photoUrl}
                  alt="Evidencia"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Data */}
              <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 space-y-1">
                <p><strong>Descripción:</strong> {selectedReport.description}</p>
                <p><strong>Ubicación:</strong> {selectedReport.location} (Lat: {selectedReport.coords.lat}, Lng: {selectedReport.coords.lng})</p>
                <p><strong>Reportado por:</strong> {selectedReport.citizenName} · {selectedReport.citizenPhone}</p>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1.5">
                  Cambiar Estado de la Cuadrilla *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewStatus('pendiente')}
                    className={`py-2 px-2 rounded-xl text-xs font-black uppercase transition-all ${
                      newStatus === 'pendiente'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Pendiente
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewStatus('en_proceso')}
                    className={`py-2 px-2 rounded-xl text-xs font-black uppercase transition-all ${
                      newStatus === 'en_proceso'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    En Proceso
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewStatus('resuelto')}
                    className={`py-2 px-2 rounded-xl text-xs font-black uppercase transition-all ${
                      newStatus === 'resuelto'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Resuelto
                  </button>
                </div>
              </div>

              {/* Official Technical Observation */}
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Observación Oficial / Nota de Cuadrilla
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder="Ej. Cuadrilla #2 reemplazó la fotocelda y bombilla LED de 150W. Área en perfecto funcionamiento."
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold"
                >
                  Cerrar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#527B45] text-white font-bold hover:bg-[#436737]"
                >
                  Guardar y Notificar a Ciudadano
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
