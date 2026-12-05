import React from 'react';
import { CitizenReport } from '../../types';
import { X, MapPin, Calendar, User, Clock, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface ReportDetailModalProps {
  report: CitizenReport;
  onClose: () => void;
}

export const ReportDetailModal: React.FC<ReportDetailModalProps> = ({ report, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header Photo */}
        <div className="relative h-48 sm:h-56 bg-gray-900 shrink-0">
          <img
            src={report.photoUrl}
            alt={report.type}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="font-mono text-xs font-bold text-[#A8BE83] block">
              {report.code}
            </span>
            <h3 className="text-base sm:text-lg font-black leading-tight">
              {report.type}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          {/* Status pill & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-500">Estado actual:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                  report.status === 'resuelto'
                    ? 'bg-emerald-100 text-emerald-800'
                    : report.status === 'en_proceso'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {report.status === 'resuelto'
                  ? '✓ Resuelto'
                  : report.status === 'en_proceso'
                  ? '⚡ En Proceso'
                  : '⏳ Pendiente'}
              </span>
            </div>

            <span className="text-gray-400 font-medium">Registrado: {report.createdAt}</span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider mb-1">
              Descripción de la Incidencia:
            </h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-[#FDFBD4]/40 p-3 rounded-2xl border border-[#E3DFBA]/50">
              {report.description}
            </p>
          </div>

          {/* Location */}
          <div className="text-xs text-[#254C32] space-y-1">
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider">
              Ubicación Reportada:
            </h4>
            <div className="flex items-start gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
              <MapPin className="w-4 h-4 text-[#527B45] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">{report.location}</span>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  Lat: {report.coords.lat}, Lng: {report.coords.lng}
                </p>
              </div>
            </div>
          </div>

          {/* Technician Notes Timeline */}
          <div>
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider mb-2.5">
              Historial y Observaciones Municipales:
            </h4>

            <div className="relative pl-5 space-y-3 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E3DFBA]">
              {report.notes.map(note => (
                <div key={note.id} className="relative text-xs">
                  <div className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#527B45] ring-4 ring-white" />
                  <div className="flex items-center justify-between text-[11px] text-gray-400 mb-0.5">
                    <span className="font-bold text-[#254C32]">{note.author}</span>
                    <span>{note.date}</span>
                  </div>
                  <p className="text-gray-600 bg-gray-50 p-2 rounded-xl border border-gray-100">
                    {note.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
