import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NewsArticle, NewsCategory, PublicationStatus } from '../../types';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Heart,
  Calendar,
  Image as ImageIcon,
  Check,
  X,
  Sparkles
} from 'lucide-react';

export const AdminNews: React.FC = () => {
  const { news, addNews, updateNews, deleteNews } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Obras');
  const [author, setAuthor] = useState('Alcaldía Municipal de Olá');
  const [date, setDate] = useState('18 de Mayo, 2026');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80');
  const [status, setStatus] = useState<PublicationStatus>('published');
  const [isFeatured, setIsFeatured] = useState(false);

  const openCreateModal = () => {
    setEditingArticle(null);
    setTitle('');
    setSummary('');
    setContent('');
    setCategory('Obras');
    setAuthor('Alcaldía Municipal de Olá');
    setDate(new Date().toLocaleDateString('es-PA', { day: 'numeric', month: 'long', year: 'numeric' }));
    setImage('https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80');
    setStatus('published');
    setIsFeatured(false);
    setIsModalOpen(true);
  };

  const openEditModal = (article: NewsArticle) => {
    setEditingArticle(article);
    setTitle(article.title);
    setSummary(article.summary);
    setContent(article.content);
    setCategory(article.category);
    setAuthor(article.author);
    setDate(article.date);
    setImage(article.image);
    setStatus(article.status);
    setIsFeatured(!!article.isFeatured);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    if (editingArticle) {
      updateNews(editingArticle.id, {
        title,
        summary,
        content,
        category,
        author,
        date,
        image,
        status,
        isFeatured
      });
    } else {
      addNews({
        title,
        summary,
        content,
        category,
        author,
        date,
        image,
        status,
        isFeatured
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Sistema de Gestión de Contenidos (CMS)
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Gestión de Noticias y Comunicados
          </h1>
          <p className="text-xs text-gray-500">
            Crea, edita, programa y elimina publicaciones que se reflejan de inmediato en la app ciudadana.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Nueva Noticia</span>
        </button>
      </div>

      {/* News Table / Grid */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="p-4">Noticia</th>
                <th className="p-4">Categoría</th>
                <th className="p-4">Fecha</th>
                <th className="p-4">Estado</th>
                <th className="p-4">Impacto</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {news.map(article => (
                <tr key={article.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 bg-gray-100"
                      />
                      <div className="min-w-0 max-w-xs">
                        <div className="flex items-center gap-1.5">
                          {article.isFeatured && (
                            <span className="px-1.5 py-0.2 rounded bg-amber-500 text-white text-[9px] font-black">
                              DESTACADA
                            </span>
                          )}
                          <strong className="text-[#254C32] font-black block truncate">
                            {article.title}
                          </strong>
                        </div>
                        <p className="text-[11px] text-gray-500 truncate">
                          {article.summary}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3F0D9] text-[#254C32] font-bold text-[10px]">
                      {article.category}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 text-[11px]">
                    {article.date}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        article.status === 'published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : article.status === 'draft'
                          ? 'bg-gray-100 text-gray-700'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {article.status === 'published'
                        ? 'Publicado'
                        : article.status === 'draft'
                        ? 'Borrador'
                        : 'Inactivo'}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 text-[11px]">
                    <span className="flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {article.views}
                      </span>
                      <span className="flex items-center gap-1 text-rose-500">
                        <Heart className="w-3 h-3 fill-rose-500" /> {article.likes}
                      </span>
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => openEditModal(article)}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-[#527B45] hover:bg-emerald-50 transition-colors"
                        title="Editar"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`¿Estás seguro de eliminar "${article.title}"?`)) {
                            deleteNews(article.id);
                          }
                        }}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal to Create / Edit News (CMS Requirement) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-modal border border-gray-200 flex flex-col">
            <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                {editingArticle ? 'Editar Noticia / Comunicado' : 'Crear Nueva Noticia en CMS'}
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
                  Título de la Noticia *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Ej. Nueva jornada de bacheo en vía a Los Picachos"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Categoría
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as NewsCategory)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none font-bold"
                  >
                    <option value="Obras">Obras</option>
                    <option value="Servicios">Servicios</option>
                    <option value="Cultura">Cultura</option>
                    <option value="Ambiente">Ambiente</option>
                    <option value="Salud">Salud</option>
                    <option value="Deportes">Deportes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Estado de Publicación
                  </label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as PublicationStatus)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none font-bold"
                  >
                    <option value="published">Publicado (Visible en App)</option>
                    <option value="draft">Borrador (Oculto)</option>
                    <option value="inactive">Inactivo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  URL de Imagen de Portada
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={e => setImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Resumen Corto (Aparece en inicio y tarjetas) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={e => setSummary(e.target.value)}
                  placeholder="Breve extracto de 1 o 2 oraciones..."
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Contenido Completo de la Noticia *
                </label>
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Redacta todo el comunicado municipal..."
                  className="w-full p-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={isFeatured}
                  onChange={e => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 rounded text-[#527B45] focus:ring-[#527B45]"
                />
                <label htmlFor="featured-check" className="font-bold text-[#254C32] cursor-pointer">
                  Marcar como Noticia DESTACADA en la portada
                </label>
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#527B45] text-white font-bold hover:bg-[#436737]"
                >
                  Guardar y Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
