import React, { useState } from 'react';
import { X, ChevronDown, HelpCircle, Search } from 'lucide-react';

interface FAQModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FAQModal: React.FC<FAQModalProps> = ({ isOpen, onClose }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const faqs = [
    {
      q: '¿Cómo puedo reportar un problema en mi sector (basura, agua, luminaria)?',
      a: 'Ingresa al módulo "Reportes" en la barra inferior. Selecciona la categoría, describe el problema, adjunta una fotografía y confirma tu ubicación GPS. Tu solicitud se asignará de inmediato a la cuadrilla municipal.'
    },
    {
      q: '¿Qué días pasa el camión recolector de basura en mi corregimiento?',
      a: 'En Olá Centro pasa los Lunes, Miércoles y Viernes de 7:00 AM a 11:00 AM. En El Picacho y Vía Cascada los Martes y Jueves. En La Pava y El Palmar los Miércoles y Sábados. Puedes consultar el calendario interactivo en la pestaña de Recolección.'
    },
    {
      q: '¿Cómo solicito un certificado de Paz y Salvo Municipal?',
      a: 'Ve a la sección "Servicios" -> "Trámites y Solicitudes". Añade el trámite de Paz y Salvo ($2.50 USD) a tu solicitud. Una vez completado, podrás retirarlo en la Tesorería Municipal o descargarlo digitalmente.'
    },
    {
      q: '¿Pueden los vecinos proponer reuniones comunitarias?',
      a: 'Sí. En la sección "Reuniones", haz clic en la tarjeta "+ ¿Quieres proponer un tema?". Completa el formulario y tu propuesta será revisada por la Junta Comunal para fijar fecha y quórum.'
    },
    {
      q: '¿Cómo funciona el mapa comunitario interactivo?',
      a: 'El mapa muestra todas las incidencias reportadas en el Distrito de Olá clasificadas por colores (rojo para basura, verde para calles, naranja para luminarias, azul para agua). Puedes filtrar y buscar por dirección o código de reporte.'
    },
    {
      q: '¿Dónde puedo consultar los horarios de las chivas y transporte hacia Penonomé?',
      a: 'En "Servicios" -> "Transporte Comunitario" encontrarás los horarios de salida desde el Parque Central de Olá hacia Natá y Penonomé, con sus tarifas oficiales reguladas.'
    }
  ];

  const filtered = faqs.filter(
    f =>
      f.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[88vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#527B45]/15 text-[#527B45] flex items-center justify-center">
              <HelpCircle className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Preguntas Frecuentes (FAQ)
              </h3>
              <p className="text-[11px] text-gray-500">Respuestas desplegables a dudas comunitarias comunes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="px-5 pt-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar en preguntas frecuentes..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
            />
          </div>
        </div>

        {/* Accordion List (UTP Requirement) */}
        <div className="p-5 overflow-y-auto space-y-2.5 flex-1">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#E3DFBA] bg-white overflow-hidden transition-all shadow-2xs"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#FDFBD4]/50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#254C32]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#527B45] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-3.5 pt-0 text-xs text-gray-600 leading-relaxed border-t border-gray-50 bg-[#FDFBD4]/30 animate-in fade-in duration-150">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
