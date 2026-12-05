import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WasteRoute } from '../../types';
import { Truck, RotateCw, Plus, Clock, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const AdminWaste: React.FC = () => {
  const { wasteStatus, updateWasteStatus, addNotification } = useApp();
  const [truckStatus, setTruckStatus] = useState(wasteStatus.truckStatus);
  const [street, setStreet] = useState(wasteStatus.truckLocation.street);
  const [routes, setRoutes] = useState<WasteRoute[]>(wasteStatus.routes);
  const [noticeMessage, setNoticeMessage] = useState('');
  const [noticeSent, setNoticeSent] = useState(false);

  const handleUpdateTruck = (e: React.FormEvent) => {
    e.preventDefault();
    updateWasteStatus({
      truckStatus,
      truckLocation: {
        ...wasteStatus.truckLocation,
        street
      }
    });

    addNotification({
      title: `Estado del Camión de Aseo Actualizado`,
      message: `El camión ahora se encuentra: ${truckStatus} (${street}).`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio'
    });
  };

  const handleBroadcastNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeMessage.trim()) return;

    addNotification({
      title: 'Aviso sobre el Servicio de Recolección',
      message: noticeMessage,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio'
    });

    setNoticeSent(true);
    setTimeout(() => {
      setNoticeSent(false);
      setNoticeMessage('');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Servicios Públicos Municipales
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Gestión de Recolección de Basura y Rutas
          </h1>
          <p className="text-xs text-gray-500">
            Control en vivo del estado del camión, configuración de recorridos y emisión de avisos de servicio.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Live Truck Controller */}
        <form onSubmit={handleUpdateTruck} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="p-2 rounded-xl bg-[#527B45] text-white">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#254C32]">
                Control del Camión Recolector (En Vivo)
              </h3>
              <p className="text-[11px] text-gray-400">
                Al actualizar el estado, los ciudadanos verán el radar y la ruta en su mapa.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Estado Operativo Actual
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              {(['EN RUTA', 'EN BASE', 'EN ESPERA', 'MANTENIMIENTO'] as const).map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setTruckStatus(st)}
                  className={`py-2 px-3 rounded-xl border transition-all ${
                    truckStatus === st
                      ? 'bg-[#527B45] text-white border-[#527B45] shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Calle / Ubicación Actual del Camión
            </label>
            <input
              type="text"
              value={street}
              onChange={e => setStreet(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#254C32] text-white text-xs font-bold hover:bg-black transition-all shadow-sm"
          >
            Actualizar Ubicación y Estado en Vivo
          </button>
        </form>

        {/* Broadcast Change in Service Notice */}
        <form onSubmit={handleBroadcastNotice} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="p-2 rounded-xl bg-amber-500 text-white">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#254C32]">
                Publicar Aviso de Cambio en el Servicio
              </h3>
              <p className="text-[11px] text-gray-400">
                Informa a los vecinos sobre retrasos por lluvia o feriados.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
              Mensaje del Comunicado
            </label>
            <textarea
              required
              rows={4}
              value={noticeMessage}
              onChange={e => setNoticeMessage(e.target.value)}
              placeholder="Ej. Por motivos de mantenimiento de maquinaria, el recorrido del jueves en El Palmar pasará en horario vespertino a las 2:00 PM..."
              className="w-full p-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#E69526] text-white text-xs font-bold hover:bg-amber-600 transition-all shadow-sm"
          >
            {noticeSent ? '¡Aviso Notificado a los Ciudadanos!' : 'Publicar Alerta a los Vecinos'}
          </button>
        </form>
      </div>

      {/* Routes List and Sectors */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-3">
        <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider">
          Rutas Registradas por Corregimiento / Sector
        </h3>

        <div className="space-y-2">
          {routes.map(r => (
            <div
              key={r.id}
              className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div>
                <strong className="text-sm text-[#254C32] block">{r.sectorName}</strong>
                <p className="text-gray-500 mt-0.5">
                  Días: <strong>{r.days.join(', ')}</strong> · Horario: <strong>{r.schedule}</strong> · Conductor: {r.driverName} ({r.truckId})
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-[#A8BE83]/30 text-[#254C32] font-black text-[10px] self-start sm:self-auto">
                {r.wasteType}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
