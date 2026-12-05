import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { NewsDetailModal } from './NewsDetailModal';
import { Search, Filter, Sparkles, Calendar, Heart, Eye, ArrowRight, Share2 } from 'lucide-react';
import { NewsCategory, NewsArticle } from '../../types';

interface NewsScreenProps {
  onOpenNotifications: () => void;
}

export const NewsScreen: React.FC<NewsScreenProps> = ({ onOpenNotifications }) => {
  const { news, selectedNews, setSelectedNews, likeNews } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', 'Obras', 'Servicios', 'Cultura', 'Ambiente'];

  const filteredNews = news.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === 'Todas' || item.category === selectedCategory;
    return matchesSearch && matchesCat && item.status === 'published';
  });

  const featured = news.find(n => n.isFeatured) || news[0];

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        {/* Title & Search Bar */}
        <div>
          <span className="text-[11px] font-bold text-[#527B45] uppercase tracking-wider">
            Distrito de Olá
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
            Novedades y Comunicados
          </h2>
        </div>

        {/* Search & Category Pills */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar noticias, obras o eventos..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#527B45] shadow-xs"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#527B45] text-white shadow-xs'
                    : 'bg-white text-[#254C32] border border-[#E3DFBA] hover:bg-[#F3F0D9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured News Hero Card matching Figma Screen 06 */}
        {featured && selectedCategory === 'Todas' && !searchTerm && (
          <div
            onClick={() => setSelectedNews(featured)}
            className="bg-white rounded-3xl overflow-hidden border border-[#E3DFBA] shadow-card hover:shadow-lg cursor-pointer transition-all group"
          >
            <div className="relative h-48 sm:h-64 overflow-hidden bg-gray-100">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E69526] text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  DESTACADO
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                  {featured.category}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                {featured.date}
              </span>
              <h3 className="text-base sm:text-lg font-black text-[#254C32] leading-snug group-hover:text-[#527B45] transition-colors">
                {featured.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 mt-1.5 leading-relaxed">
                {featured.summary}
              </p>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 text-xs">
                <div className="flex items-center gap-3 text-gray-500 text-[11px]">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> {featured.views} lecturas
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-500" /> {featured.likes}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#527B45] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Leer completa</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid of Other News matching Figma Screen 06 */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-[#254C32] uppercase tracking-wider">
            Todas las publicaciones
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredNews.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedNews(item)}
                className="bg-white rounded-2xl overflow-hidden border border-[#E3DFBA] shadow-card hover:shadow-md cursor-pointer transition-all flex flex-col group"
              >
                <div className="h-36 overflow-hidden bg-gray-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold">
                    {item.category}
                  </span>
                </div>
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block mb-1">
                      {item.date}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-[#254C32] leading-snug line-clamp-2 group-hover:text-[#527B45] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-gray-100 text-[11px]">
                    <span className="text-gray-400">{item.author}</span>
                    <span className="font-bold text-[#527B45] flex items-center gap-1">
                      Ver detalle <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Detail Modal */}
      {selectedNews && (
        <NewsDetailModal
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
          onLike={() => likeNews(selectedNews.id)}
        />
      )}
    </div>
  );
};
