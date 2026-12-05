import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CommunityMeeting } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
  Pencil,
  Trash2,
  XCircle,
  CheckCircle2,
  X
} from 'lucide-react';

export const AdminMeetings: React.FC = () => {
  const { meetings, addMeeting, updateMeeting, cancelMeeting } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<CommunityMeeting | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('Salón de Usos Múltiples, Bloque A');
  const [quorum, setQuorum] = useState(100);
  const [category, setCategory] = useState<'Asamblea General' | 'Seguridad' | 'Salud y Ambiente' | 'Juventud y Deporte' | 'Presupuesto Participativo'>('Asamblea General');
  const [isHighlighted, setIsHighlighted] = useState(false);

  const openCreateModal = () => {
    setEditingMeeting(null);
    setTitle('');
    setDescription('');
    setDate('Sábado, 12 de Septiembre, 2026');
    setTime('10:00 AM - 12:00 PM');
    setLocation('Salón de Usos Múltiples, Bloque A');
    setQuorum(80);
    setCategory('Asamblea General');
    setIsHighlighted(false);
    setIsModalOpen(true);
  };

  const openEditModal = (meeting: CommunityMeeting) => {
    setEditingMeeting(meeting);
    setTitle(meeting.title);
    setDescription(meeting.description);
    setDate(meeting.date);
    setTime(meeting.time);
    setLocation(meeting.location);
    setQuorum(meeting.quorum);
    setCategory(meeting.category);
    setIsHighlighted(!!meeting.isHighlighted);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date) return;

    if (editingMeeting) {
      updateMeeting(editingMeeting.id, {
        title,
        description,
        date,
        time,
        location,
        quorum,
        category,
        isHighlighted
      });
    } else {
      addMeeting({
        title,
        description,
        date,
        time,
        location,
        quorum,
        status: 'programada',
        category,
        isHighlighted,
        proposedBy: 'Administración Municipal de Olá'
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Participación Ciudadana
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Gestión de Reuniones Comunitarias
          </h1>
          <p className="text-xs text-gray-500">
            Convoca asambleas generales, comités vecinales y monitorea la confirmación de quórum.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Convocar Nueva Reunión</span>
        </button>
      </div>

      {/* Grid of Meetings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {meetings.map(meeting => (
          <div
            key={meeting.id}
            className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32] font-black text-[10px] uppercase">
                  {meeting.category}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    meeting.status === 'programada'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {meeting.status}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-black text-[#254C32]">
                {meeting.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                {meeting.description}
              </p>

              <div className="mt-3 p-3 rounded-2xl bg-gray-50 border border-gray-100 space-y-1 text-xs text-[#254C32]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#527B45]" />
                  <span>{meeting.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#527B45]" />
                  <span>{meeting.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#527B45]" />
                  <span>{meeting.location}</span>
                </div>
              </div>
            </div>

            {/* Attendees and Actions */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="font-bold text-[#527B45] flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>{meeting.attendees.length} de {meeting.quorum} asistentes</span>
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEditModal(meeting)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-[#527B45] hover:bg-emerald-50"
                  title="Editar"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                {meeting.status !== 'cancelada' && (
                  <button
                    onClick={() => cancelMeeting(meeting.id)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-rose-600 hover:bg-rose-50"
                    title="Cancelar Reunión"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Meeting Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-modal border border-gray-200 flex flex-col">
            <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-base font-black text-[#254C32]">
                {editingMeeting ? 'Modificar Información de Reunión' : 'Nueva Reunión Comunitaria'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-black rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-3.5 flex-1 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Nombre de la Reunión / Asunto *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Categoría
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  >
                    <option value="Asamblea General">Asamblea General</option>
                    <option value="Seguridad">Seguridad Vecinal</option>
                    <option value="Salud y Ambiente">Salud y Ambiente</option>
                    <option value="Juventud y Deporte">Juventud y Deporte</option>
                    <option value="Presupuesto Participativo">Presupuesto Participativo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Quórum Objetivo
                  </label>
                  <input
                    type="number"
                    value={quorum}
                    onChange={e => setQuorum(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Fecha
                  </label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Hora
                  </label>
                  <input
                    type="text"
                    required
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Lugar
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Descripción y Agenda *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="highlight-check"
                  checked={isHighlighted}
                  onChange={e => setIsHighlighted(e.target.checked)}
                  className="w-4 h-4 rounded text-[#527B45] focus:ring-[#527B45]"
                />
                <label htmlFor="highlight-check" className="font-bold text-[#254C32] cursor-pointer">
                  Destacar como Convocatoria Principal (Aparece en tarjeta grande)
                </label>
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#527B45] text-white font-bold hover:bg-[#436737]"
                >
                  Guardar Reunión
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
