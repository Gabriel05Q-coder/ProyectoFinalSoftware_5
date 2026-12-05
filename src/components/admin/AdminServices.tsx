import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceNotice } from '../../types';
import { Droplets, Plus, Trash2, AlertTriangle, Phone, MapPin, Clock } from 'lucide-react';

export const AdminServices: React.FC = () => {
  const { serviceNotices, addServiceNotice, deleteServiceNotice } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [serviceType, setServiceType] = useState<'agua' | 'basura' | 'alumbrado' | 'transporte'>('agua');
  const [severity, setSeverity] = useState<'baja' | 'media' | 'alta' | 'urgente'>('alta');
  const [date, setDate] = useState('Hoy');
  const [time, setTime] = useState('02:00 PM - 05:00 PM');
  const [affectedSector, setAffectedSector] = useState('Olá Centro');
  const [contactPhone, setContactPhone] = useState('997-8140');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    addServiceNotice({
      title,
      description,
      serviceType,
      severity,
      date,
      time,
      affectedSector,
      status: 'activo',
      contactPhone
    });

    setIsModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Infraestructura y Servicios
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Gestión de Avisos de Agua y Servicios
          </h1>
          <p className="text-xs text-gray-500">
            Publica cortes programados, mantenimientos de acueductos rurales y advertencias de presión.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Publicar Nuevo Aviso</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {serviceNotices.map(notice => (
          <div
            key={notice.id}
            className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-black text-[10px] uppercase">
                  {notice.serviceType.toUpperCase()}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    notice.severity === 'alta' || notice.severity === 'urgente'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {notice.severity}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-black text-[#254C32]">
                {notice.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                {notice.description}
              </p>

              <div className="mt-3 p-3 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-[#254C32] space-y-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#527B45]" />
                  <span>{notice.date} {notice.time ? `· ${notice.time}` : ''}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#527B45]" />
                  <span>Sector: {notice.affectedSector}</span>
                </div>
                {notice.contactPhone && (
                  <div className="flex items-center gap-2 text-gray-500 font-mono">
                    <Phone className="w-3.5 h-3.5 text-[#527B45]" />
                    <span>Contacto: {notice.contactPhone}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => {
                  if (window.confirm('¿Deseas retirar este aviso del portal ciudadano?')) {
                    deleteServiceNotice(notice.id);
                  }
                }}
                className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Retirar Aviso</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-modal border border-gray-200 space-y-4">
            <h3 className="text-base font-black text-[#254C32]">
              Emitir Aviso de Servicio Municipal
            </h3>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Título del Aviso *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Ej. Corte de agua por reparación de matriz"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Tipo de Servicio
                  </label>
                  <select
                    value={serviceType}
                    onChange={e => setServiceType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  >
                    <option value="agua">Agua Potable</option>
                    <option value="alumbrado">Alumbrado</option>
                    <option value="basura">Aseo y Basura</option>
                    <option value="transporte">Transporte</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                    Nivel de Severidad
                  </label>
                  <select
                    value={severity}
                    onChange={e => setSeverity(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                  >
                    <option value="alta">Alta / Interrupción Total</option>
                    <option value="media">Media / Baja Presión</option>
                    <option value="baja">Baja / Aviso Preventivo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Sector Afectado
                </label>
                <input
                  type="text"
                  required
                  value={affectedSector}
                  onChange={e => setAffectedSector(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Descripción Detallada *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Detalla las horas estimadas de restablecimiento..."
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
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
                  Publicar Aviso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
