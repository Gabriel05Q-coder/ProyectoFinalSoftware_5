import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, Send, AlertTriangle, CheckCircle2, Megaphone } from 'lucide-react';

export const AdminNotifications: React.FC = () => {
  const { notifications, addNotification, setAlertDismissed, addServiceNotice } = useApp();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetSector, setTargetSector] = useState('Todos los corregimientos');
  const [isUrgentBanner, setIsUrgentBanner] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    addNotification({
      title,
      message,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: isUrgentBanner ? 'alerta' : 'servicio',
      targetSector: targetSector !== 'Todos los corregimientos' ? targetSector : undefined
    });

    if (isUrgentBanner) {
      // Re-enable global alert banner on Citizen Home
      setAlertDismissed(false);
      addServiceNotice({
        title,
        description: message,
        serviceType: 'agua',
        severity: 'alta',
        date: 'Hoy',
        affectedSector: targetSector,
        status: 'activo'
      });
    }

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setTitle('');
      setMessage('');
      setIsUrgentBanner(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Comunicaciones Oficiales
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Emisión de Alertas y Notificaciones Push
          </h1>
          <p className="text-xs text-gray-500">
            Envía avisos segmentados por sector o emite alertas de emergencia comunitaria.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Creator Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
            <div className="p-2 rounded-xl bg-[#527B45] text-white">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#254C32]">
                Crear Nueva Notificación
              </h3>
              <p className="text-[11px] text-gray-400">
                Se enviará a los dispositivos de los ciudadanos registrados.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Título de la Notificación *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Ej. Alerta por crecida de río en El Copé"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Sector / Audiencia Objetivo
            </label>
            <select
              value={targetSector}
              onChange={e => setTargetSector(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none font-bold"
            >
              <option value="Todos los corregimientos">Todos los Corregimientos de Olá</option>
              <option value="Olá Centro (Cabecera)">Olá Centro</option>
              <option value="El Picacho y Vía Cascada">El Picacho</option>
              <option value="El Copé">El Copé</option>
              <option value="La Pava">La Pava</option>
              <option value="El Palmar">El Palmar</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Mensaje del Comunicado *
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Texto claro y conciso para la notificación..."
              className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none resize-none"
            />
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-2">
            <input
              type="checkbox"
              id="urgent-alert"
              checked={isUrgentBanner}
              onChange={e => setIsUrgentBanner(e.target.checked)}
              className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
            />
            <label htmlFor="urgent-alert" className="font-bold text-amber-950 cursor-pointer">
              Fijar como "Alerta Comunitaria Urgente" (Aparece en la cinta superior de Inicio)
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#527B45] text-white font-bold text-xs hover:bg-[#436737] transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>{sent ? '¡Notificación Emitida!' : 'Enviar Notificación Inmediata'}</span>
          </button>
        </form>

        {/* History of Sent Notifications */}
        <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-3">
          <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider">
            Historial de Notificaciones Emitidas ({notifications.length})
          </h3>

          <div className="space-y-2 overflow-y-auto max-h-[380px] pr-1">
            {notifications.map(n => (
              <div
                key={n.id}
                className="p-3 rounded-2xl bg-gray-50 border border-gray-100 space-y-1 text-xs"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[#254C32] font-black">{n.title}</strong>
                  <span className="text-[10px] text-gray-400 font-mono">
                    {n.date} {n.time}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {n.message}
                </p>
                {n.targetSector && (
                  <span className="inline-block text-[10px] font-bold px-2 py-0.2 rounded bg-gray-200 text-gray-700 mt-1">
                    Destino: {n.targetSector}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
