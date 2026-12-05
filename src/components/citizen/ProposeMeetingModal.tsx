import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, Plus, CheckCircle2 } from 'lucide-react';

interface ProposeMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProposeMeetingModal: React.FC<ProposeMeetingModalProps> = ({ isOpen, onClose }) => {
  const { addMeeting, currentUser } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('Salón de Usos Múltiples de Olá');
  const [category, setCategory] = useState<'Seguridad' | 'Salud y Ambiente' | 'Juventud y Deporte' | 'Presupuesto Participativo'>('Seguridad');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date) return;

    addMeeting({
      title,
      description,
      date,
      time: time || '06:00 PM',
      location,
      quorum: 30,
      status: 'programada',
      category,
      proposedBy: currentUser?.name || 'Vecino de Olá'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-modal border border-[#E3DFBA] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#527B45]/15 flex items-center justify-center text-[#527B45] mb-3">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-[#254C32] mb-1">
              Proponer Reunión Comunitaria
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              Completa los datos del tema que deseas tratar con los vecinos y la junta comunal.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Título de la Reunión / Tema
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Ej. Mejoras en la iluminación del camino a La Pava"
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Categoría
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                >
                  <option value="Seguridad">Seguridad y Vigilancia</option>
                  <option value="Salud y Ambiente">Salud y Medio Ambiente</option>
                  <option value="Juventud y Deporte">Juventud y Deporte</option>
                  <option value="Presupuesto Participativo">Presupuesto y Obras</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Fecha Tentativa
                  </label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    placeholder="Ej. Sábado 5 de Septiembre"
                    className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Hora
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    placeholder="Ej. 06:00 PM"
                    className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Lugar Propuesto
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Descripción y Objetivos
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Explica por qué es importante esta reunión para los vecinos..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] transition-all shadow-sm mt-2"
              >
                Enviar Propuesta a la Alcaldía
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <CheckCircle2 className="w-14 h-14 text-[#527B45] mx-auto mb-2" />
            <h3 className="text-base font-black text-[#254C32]">
              ¡Propuesta Registrada!
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Tu propuesta ha sido enviada y publicada para que otros vecinos puedan sumarse.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
