import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { ReportCategory } from '../../types';
import {
  Camera,
  MapPin,
  Send,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Image as ImageIcon,
  Crosshair,
  ListOrdered
} from 'lucide-react';

interface NewReportScreenProps {
  onOpenNotifications: () => void;
}

export const NewReportScreen: React.FC<NewReportScreenProps> = ({ onOpenNotifications }) => {
  const { addReport, currentUser, setScreen } = useApp();

  const [category, setCategory] = useState<ReportCategory>('Basura');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80');
  const [locationName, setLocationName] = useState('Calle Principal, altura Farmacia Municipal, Olá');
  const [coords, setCoords] = useState({ lat: 8.4235, lng: -80.6472 });
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const samplePhotos: { label: string; url: string; cat: ReportCategory }[] = [
    {
      label: 'Montículo de Basura',
      url: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
      cat: 'Basura'
    },
    {
      label: 'Luminaria Dañada',
      url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
      cat: 'Alumbrado'
    },
    {
      label: 'Bache en Carretera',
      url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80',
      cat: 'Calles'
    },
    {
      label: 'Fuga de Agua',
      url: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
      cat: 'Agua'
    }
  ];

  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    setTimeout(() => {
      setIsDetectingLocation(false);
      setCoords({ lat: 8.4238, lng: -80.6465 });
      setLocationName('Av. Los Picachos con Calle 2da Este, Olá Centro');
    }, 900);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const code = addReport({
      type: `${category} en vía pública`,
      category,
      description,
      photoUrl,
      location: locationName,
      coords,
      status: 'pendiente',
      citizenName: currentUser?.name || 'Vecino de Olá',
      citizenEmail: currentUser?.email || 'vecino@ola.gob.pa',
      citizenPhone: currentUser?.phone || '+507 6890-0000'
    });

    setSubmittedCode(code);
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-2xl mx-auto px-4 pt-3 space-y-4">
        {/* Navigation tabs between New Report and My Reports */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
              Nuevo Reporte
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5D4E] mt-0.5">
              Ayúdanos a mejorar nuestra comunidad informando incidencias en tiempo real.
            </p>
          </div>

          <button
            onClick={() => setScreen('my_reports')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-[#F3F0D9] shadow-xs"
          >
            <ListOrdered className="w-4 h-4 text-[#527B45]" />
            <span>Mis Reportes</span>
          </button>
        </div>

        {/* Confirmation Modal upon Report Submission */}
        {submittedCode ? (
          <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-modal text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
            </div>

            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45] bg-[#527B45]/10 px-3 py-1 rounded-full">
                ¡Reporte Enviado con Éxito!
              </span>
              <h3 className="text-xl font-black text-[#254C32] mt-2">
                Folio: {submittedCode}
              </h3>
              <p className="text-xs text-gray-600 mt-1 max-w-sm mx-auto">
                Tu reporte ha sido remitido directamente a la cuadrilla de atención municipal. Recibirás notificaciones conforme avance su resolución.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={() => setScreen('my_reports')}
                className="flex-1 py-3 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm transition-all"
              >
                Ver en Mis Reportes
              </button>
              <button
                onClick={() => setScreen('report_map')}
                className="flex-1 py-3 px-4 rounded-xl border border-[#E3DFBA] text-[#254C32] text-xs font-bold hover:bg-[#F3F0D9] transition-all"
              >
                Ver en Mapa Comunitario
              </button>
              <button
                onClick={() => {
                  setSubmittedCode(null);
                  setDescription('');
                }}
                className="py-3 px-4 rounded-xl text-gray-500 hover:text-black text-xs font-medium"
              >
                Crear otro
              </button>
            </div>
          </div>
        ) : (
          /* Form matching Figma Screen 08 */
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 border border-[#E3DFBA] shadow-card space-y-4">
            {/* Category Dropdown */}
            <div>
              <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1.5">
                Tipo de Problema *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as ReportCategory)}
                className="w-full px-3.5 py-3 rounded-2xl bg-[#FDFBD4]/30 border border-[#E3DFBA] text-xs font-bold text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              >
                <option value="Basura">🗑 Basura y vertederos clandestinos</option>
                <option value="Calles">🛣 Calles deterioradas y baches</option>
                <option value="Alumbrado">💡 Alumbrado público y bombillas rotas</option>
                <option value="Agua">💧 Fuga de agua potable o drenaje</option>
                <option value="Parques">🌳 Parques y áreas verdes</option>
                <option value="Seguridad">🛡 Seguridad y convivencia ciudadana</option>
              </select>
            </div>

            {/* Description Textarea */}
            <div>
              <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1.5">
                Descripción del Problema *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe el problema con el mayor detalle posible (referencias, gravedad, cuándo comenzó)..."
                className="w-full p-3.5 rounded-2xl bg-[#FDFBD4]/30 border border-[#E3DFBA] text-xs font-medium text-[#254C32] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#527B45] resize-none"
              />
            </div>

            {/* GPS Location Card matching Figma Screen 08 */}
            <div>
              <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1.5">
                Ubicación GPS
              </label>
              <div className="relative rounded-2xl overflow-hidden border border-[#E3DFBA] bg-[#E8EEDC] p-3 shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#254C32]">
                    <MapPin className="w-4 h-4 text-[#527B45]" />
                    <span className="truncate">{locationName}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="px-2.5 py-1 rounded-xl bg-white border border-[#E3DFBA] text-[11px] font-bold text-[#527B45] hover:bg-[#F3F0D9] shadow-xs flex items-center gap-1 shrink-0"
                  >
                    <Crosshair className={`w-3.5 h-3.5 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                    <span>{isDetectingLocation ? 'Detectando...' : 'Detectar GPS'}</span>
                  </button>
                </div>

                <div className="text-[11px] text-gray-500 font-mono">
                  Coordenadas: Lat {coords.lat.toFixed(4)}, Lng {coords.lng.toFixed(4)} · Distrito de Olá
                </div>
              </div>
            </div>

            {/* Photo Section with File Upload + Presets */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold text-[#254C32] uppercase tracking-wider">
                  Evidencia Fotográfica
                </label>
                <span className="text-[10px] text-gray-400">Recomendado para atención rápida</span>
              </div>

              {/* Photo Preview */}
              {photoUrl && (
                <div className="relative h-40 rounded-2xl overflow-hidden border border-[#E3DFBA] mb-2 bg-gray-100 group">
                  <img
                    src={photoUrl}
                    alt="Evidencia"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                    Fotografía adjunta
                  </div>
                </div>
              )}

              {/* Upload Input & Sample buttons */}
              <div className="flex flex-col gap-2">
                <label className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#527B45] bg-[#FDFBD4]/40 hover:bg-[#FDFBD4] text-[#254C32] text-xs font-bold cursor-pointer flex items-center justify-center gap-2 transition-colors">
                  <Camera className="w-4 h-4 text-[#527B45]" />
                  <span>Subir fotografía desde tu dispositivo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                {/* Fast presets */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
                  <span className="text-gray-400 font-semibold shrink-0">O usa ejemplo:</span>
                  {samplePhotos.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPhotoUrl(s.url);
                        setCategory(s.cat);
                      }}
                      className="px-2 py-0.5 rounded-lg bg-gray-100 hover:bg-[#A8BE83]/30 text-gray-700 whitespace-nowrap text-[10px] font-medium"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Button matching Figma Screen 08 */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-[#527B45] text-white font-extrabold text-sm hover:bg-[#436737] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-card pt-3"
            >
              <span>Enviar Reporte</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </main>
    </div>
  );
};
