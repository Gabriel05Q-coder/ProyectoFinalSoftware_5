import React, { useState } from 'react';
import { NewsArticle } from '../../types';
import { X, Calendar, User, Eye, Heart, Share2, MessageCircle, Send, Check } from 'lucide-react';

interface NewsDetailModalProps {
  news: NewsArticle;
  onClose: () => void;
  onLike: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ news, onClose, onLike }) => {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<{ author: string; text: string; date: string }[]>([
    { author: 'Vecino de El Picacho', text: '¡Excelente noticia para nuestra comunidad! Esperamos que sigan con las mejoras.', date: 'Hace 2 horas' },
    { author: 'Rosa Castillo', text: 'Muy buen proyecto. Gracias a las autoridades por tomarnos en cuenta.', date: 'Hace 5 horas' }
  ]);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      onLike();
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments(prev => [
      ...prev,
      { author: 'Tú', text: newComment, date: 'Recién publicado' }
    ]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Modal Top Bar */}
        <div className="relative h-56 sm:h-72 overflow-hidden bg-gray-900 shrink-0">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors backdrop-blur-md"
            aria-label="Cerrar detalle"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="px-2.5 py-0.5 rounded-full bg-[#527B45] text-white text-[10px] font-black uppercase tracking-wider mb-2 inline-block shadow-sm">
              {news.category}
            </span>
            <h2 className="text-base sm:text-xl font-extrabold leading-tight text-white drop-shadow-sm">
              {news.title}
            </h2>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* Metadata bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100 text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 font-semibold text-[#254C32]">
                <User className="w-3.5 h-3.5 text-[#527B45]" /> {news.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {news.date}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold border transition-all ${
                  liked
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{news.likes + (liked ? 1 : 0)}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Compartir'}</span>
              </button>
            </div>
          </div>

          {/* Full Content */}
          <div className="text-xs sm:text-sm text-gray-700 leading-relaxed space-y-3 whitespace-pre-line font-normal">
            {news.content}
          </div>

          {/* Tags */}
          {news.tags && news.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {news.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-[#F3F0D9] text-[#254C32] text-[11px] font-bold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Citizen Comments Section */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-xs font-black text-[#254C32] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-[#527B45]" />
              <span>Comentarios Comunitarios ({comments.length})</span>
            </h4>

            {/* List */}
            <div className="space-y-2 mb-3">
              {comments.map((c, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-xs">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold text-[#254C32]">{c.author}</span>
                    <span className="text-[10px] text-gray-400">{c.date}</span>
                  </div>
                  <p className="text-gray-600">{c.text}</p>
                </div>
              ))}
            </div>

            {/* Add comment */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder="Escribe un comentario respetuoso..."
                className="flex-1 px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publicar</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
