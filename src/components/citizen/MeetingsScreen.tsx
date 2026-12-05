import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { ProposeMeetingModal } from './ProposeMeetingModal';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Users,
  Plus,
  Shield,
  HeartHandshake,
  AlertCircle
} from 'lucide-react';

interface MeetingsScreenProps {
  onOpenNotifications: () => void;
}

export const MeetingsScreen: React.FC<MeetingsScreenProps> = ({ onOpenNotifications }) => {
  const { meetings, currentUser, toggleMeetingAttendance } = useApp();
  const [isProposeOpen, setIsProposeOpen] = useState(false);

  const currentUserId = currentUser?.id || 'guest';
  const highlighted = meetings.find(m => m.isHighlighted) || meetings[0];
  const otherMeetings = meetings.filter(m => m.id !== highlighted?.id);

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        {/* Title Header matching Figma Screen 05 */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
            Próximas Reuniones
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5D4E] mt-0.5">
            Mantente informado y participa en las decisiones de tu comunidad.
          </p>
        </div>

        {/* Hero Meeting Card matching Figma Screen 05 (Asamblea General Anual 2026) */}
        {highlighted && (
          <div className="bg-white rounded-3xl overflow-hidden border border-[#E3DFBA] shadow-card">
            {/* Header image with community photo */}
            <div className="relative h-44 sm:h-52 bg-gray-900 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=1000&q=80"
                alt={highlighted.title}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-[#E69526] text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                  IMPORTANTE
                </span>
              </div>

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[11px] text-gray-300 font-bold uppercase tracking-wider block">
                  {highlighted.category}
                </span>
                <h3 className="text-base sm:text-xl font-black leading-tight drop-shadow-sm">
                  {highlighted.title}
                </h3>
              </div>
            </div>

            {/* Details and Actions */}
            <div className="p-4 sm:p-5 space-y-3">
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {highlighted.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2 border-y border-gray-100 text-xs text-[#254C32]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#527B45] shrink-0" />
                  <span className="font-semibold">{highlighted.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#527B45] shrink-0" />
                  <span className="font-semibold">{highlighted.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#527B45] shrink-0" />
                  <span className="font-semibold truncate">{highlighted.location}</span>
                </div>
              </div>

              {/* Attendance action */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <Users className="w-4 h-4 text-[#527B45]" />
                  <span>
                    <strong className="text-[#254C32]">{highlighted.attendees.length}</strong> confirmados (Quórum: {highlighted.quorum})
                  </span>
                </div>

                <button
                  onClick={() => toggleMeetingAttendance(highlighted.id)}
                  className={`py-2 px-5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                    highlighted.attendees.includes(currentUserId)
                      ? 'bg-[#254C32] text-white hover:bg-black'
                      : 'bg-[#527B45] text-white hover:bg-[#436737]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {highlighted.attendees.includes(currentUserId) ? 'Asistencia Confirmada' : 'Confirmar asistencia'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Meetings Grid matching Figma Screen 05 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {otherMeetings.map(meeting => {
            const isAttending = meeting.attendees.includes(currentUserId);
            return (
              <div
                key={meeting.id}
                className="bg-white rounded-2xl p-4 border border-[#E3DFBA] shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#A8BE83]/30 text-[#254C32] text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                      <Shield className="w-3 h-3 text-[#527B45]" />
                      {meeting.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold">
                      {meeting.status.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-black text-[#254C32] mb-1.5 leading-snug">
                    {meeting.title}
                  </h4>

                  <p className="text-[11px] text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                    {meeting.description}
                  </p>

                  <div className="space-y-1 text-[11px] text-[#254C32] bg-[#FDFBD4]/60 p-2.5 rounded-xl border border-[#E3DFBA]/50 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#527B45]" />
                      <span className="font-semibold">{meeting.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#527B45]" />
                      <span>{meeting.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#527B45]" />
                      <span className="truncate">{meeting.location}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleMeetingAttendance(meeting.id)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isAttending
                      ? 'bg-[#254C32] text-white hover:bg-black'
                      : 'bg-[#F3F0D9] text-[#254C32] border border-[#E3DFBA] hover:bg-[#527B45] hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isAttending ? 'Confirmado' : 'Confirmar asistencia'}</span>
                </button>
              </div>
            );
          })}

          {/* Action Card matching Figma: "+ ¿Quieres proponer un tema? Proponer reunión" */}
          <div className="bg-gradient-to-br from-[#A8BE83]/20 via-[#F3F0D9] to-white rounded-2xl p-4 border border-dashed border-[#527B45] shadow-card flex flex-col justify-between text-center items-center">
            <div className="my-auto py-2">
              <div className="w-12 h-12 rounded-2xl bg-[#527B45] text-white flex items-center justify-center mx-auto mb-2 shadow-xs">
                <Plus className="w-6 h-6 stroke-[2.4]" />
              </div>
              <h4 className="text-xs sm:text-sm font-black text-[#254C32] mb-1">
                ¿Quieres proponer un tema?
              </h4>
              <p className="text-[11px] text-[#4A5D4E] max-w-xs mx-auto leading-relaxed">
                Las reuniones también pueden ser iniciadas por los vecinos. Envía tu propuesta a la administración municipal.
              </p>
            </div>

            <button
              onClick={() => setIsProposeOpen(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] active:scale-95 transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Proponer reunión</span>
            </button>
          </div>
        </div>
      </main>

      {/* Propose Meeting Modal */}
      <ProposeMeetingModal
        isOpen={isProposeOpen}
        onClose={() => setIsProposeOpen(false)}
      />
    </div>
  );
};
