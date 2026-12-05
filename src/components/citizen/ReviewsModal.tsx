import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Star, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewsModal: React.FC<ReviewsModalProps> = ({ isOpen, onClose }) => {
  const { reviews, addReview, currentUser } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [serviceName, setServiceName] = useState('Recolección de Basura');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    addReview({
      serviceName,
      userName: currentUser?.name || 'Vecino de Olá',
      userSector: currentUser?.sector || 'Olá Centro',
      rating,
      comment
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setComment('');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Star className="w-5 h-5 fill-amber-500 stroke-none" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Opiniones y Reseñas Comunitarias
              </h3>
              <p className="text-[11px] text-gray-500">Califica la calidad de los servicios municipales</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Form to add a review */}
          <form onSubmit={handleSubmit} className="p-4 rounded-2xl bg-[#FDFBD4]/60 border border-[#E3DFBA] space-y-3">
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider">
              Deja tu opinión ciudadana:
            </h4>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Servicio a calificar:
              </label>
              <select
                value={serviceName}
                onChange={e => setServiceName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] focus:outline-none"
              >
                <option value="Recolección de Basura">Recolección de Basura</option>
                <option value="Avisos de Agua Potable">Avisos y Red de Agua Potable</option>
                <option value="Alumbrado Público">Alumbrado Público y Luminarias</option>
                <option value="Atención de Reportes">Atención de Reportes Ciudadanos</option>
                <option value="Portal y Chatbot Comunitario">Portal y Chatbot Comunitario</option>
              </select>
            </div>

            {/* Stars Selector */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Puntuación (1 a 5 estrellas):
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-500 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
                <span className="text-xs font-black text-[#254C32] ml-2">
                  {rating} de 5 estrellas
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Comentario u Observación:
              </label>
              <textarea
                required
                rows={2}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Cuéntanos tu experiencia o sugerencia de mejora..."
                className="w-full p-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-xs flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? '¡Opinión Registrada!' : 'Publicar Opinión'}</span>
            </button>
          </form>

          {/* List of existing reviews */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider">
              Reseñas Recientes de Vecinos ({reviews.length})
            </h4>

            {reviews.map(rev => (
              <div
                key={rev.id}
                className="p-3.5 rounded-2xl bg-white border border-gray-100 shadow-2xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-xs text-[#254C32]">
                    {rev.userName}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-gray-400">
                  <span className="font-bold text-[#527B45]">{rev.serviceName}</span>
                  <span>{rev.date} · {rev.userSector}</span>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
