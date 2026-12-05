import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  badge: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    title: 'Los Picachos de Olá',
    subtitle: 'Orgullo natural y geográfico de la provincia de Coclé',
    badge: 'Patrimonio Natural'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80',
    title: 'Inauguración Parque Central Inteligente',
    subtitle: 'Nuevas áreas verdes con riego tecnificado e iluminación LED',
    badge: 'Obras Comunitarias'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80',
    title: 'Feria Agrícola y Artesanal de Olá',
    subtitle: 'Apoya el talento campesino y la producción local este fin de semana',
    badge: 'Cultura & Tradición'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    title: 'Campaña Olá Limpio y Sostenible',
    subtitle: 'Separación domiciliaria de residuos y protección de cascadas',
    badge: 'Medio Ambiente'
  }
];

export const ImageSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const prevSlide = () => {
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent(prev => (prev + 1) % slides.length);
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-card border border-[#E3DFBA] bg-black h-48 sm:h-64 lg:h-72 select-none group"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Slides images with crossfade */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center transform scale-105 duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          
          {/* Slide Caption */}
          <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#527B45] text-white uppercase tracking-wider mb-1.5 shadow-sm">
              {slide.badge}
            </span>
            <h3 className="text-base sm:text-xl font-extrabold tracking-tight drop-shadow-sm">
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 line-clamp-1 drop-shadow-sm mt-0.5">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        aria-label="Anterior diapositiva"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        aria-label="Siguiente diapositiva"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Controls & Dots at top right */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-white hover:text-[#A8BE83] transition-colors p-0.5"
          title={isPlaying ? 'Pausar slider' : 'Reanudar slider'}
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>
        <div className="flex items-center gap-1 ml-1">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === current ? 'w-4 bg-[#A8BE83]' : 'w-1.5 bg-white/50'
              }`}
              aria-label={`Ir a diapositiva ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
