import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCheck, Trash2, X, AlertTriangle, Newspaper, Calendar, Wrench, ShieldAlert } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead, setScreen } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  if (!isOpen) return null;

  const filtered = notifications.filter(n => (filter === 'unread' ? !n.read : true));

  const getIcon = (type: string) => {
    switch (type) {
      case 'alerta':
        return <AlertTriangle className="w-4 h-4 text-[#DC3545]" />;
      case 'noticia':
        return <Newspaper className="w-4 h-4 text-[#527B45]" />;
      case 'reunion':
        return <Calendar className="w-4 h-4 text-[#254C32]" />;
      case 'reporte':
        return <Wrench className="w-4 h-4 text-[#E69526]" />;
      default:
        return <Bell className="w-4 h-4 text-[#527B45]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-modal border border-[#E3DFBA] flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#527B45]/15 flex items-center justify-center text-[#527B45]">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-[#254C32] text-base">Notificaciones</h3>
              <p className="text-[11px] text-gray-500">Avisos y comunicados oficiales</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action bar and filters */}
        <div className="flex items-center justify-between py-2.5 px-1 border-b border-gray-100">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                filter === 'all' ? 'bg-[#527B45] text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Todas ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                filter === 'unread' ? 'bg-[#527B45] text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              No leídas ({notifications.filter(n => !n.read).length})
            </button>
          </div>

          <button
            onClick={markAllNotificationsRead}
            className="text-[11px] font-semibold text-[#527B45] hover:underline flex items-center gap-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Marcar leídas</span>
          </button>
        </div>

        {/* Notifications list */}
        <div className="overflow-y-auto py-2 flex-1 space-y-2 pr-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-semibold">No tienes notificaciones pendientes</p>
            </div>
          ) : (
            filtered.map(item => (
              <div
                key={item.id}
                onClick={() => {
                  markNotificationRead(item.id);
                  if (item.type === 'noticia') setScreen('news');
                  if (item.type === 'reunion') setScreen('meetings');
                  if (item.type === 'servicio') setScreen('services');
                  if (item.type === 'reporte') setScreen('my_reports');
                  onClose();
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start ${
                  item.read
                    ? 'bg-gray-50/60 border-gray-100 text-gray-600 opacity-80'
                    : 'bg-[#FDFBD4]/60 border-[#E3DFBA] text-[#254C32] shadow-sm'
                } hover:bg-[#F3F0D9]`}
              >
                <div className="p-2 rounded-xl bg-white shadow-xs shrink-0 mt-0.5">
                  {getIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <h4 className="text-xs font-extrabold truncate">{item.title}</h4>
                    <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">
                      {item.time || item.date}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">
                    {item.message}
                  </p>
                </div>
                {!item.read && (
                  <span className="w-2 h-2 rounded-full bg-[#527B45] shrink-0 mt-2" />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
