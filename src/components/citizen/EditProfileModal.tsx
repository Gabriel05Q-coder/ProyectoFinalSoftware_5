import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle2, User, Phone, MapPin } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, updateProfile } = useApp();
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [sector, setSector] = useState(currentUser?.sector || 'Olá Centro (Cabecera)');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const sectors = [
    'Olá Centro (Cabecera)',
    'El Picacho y Vía Cascada',
    'El Copé',
    'La Pava',
    'El Palmar',
    'Los Higuerones',
    'El Hato de San Juan'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, sector });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-modal border border-[#E3DFBA] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {!saved ? (
          <div>
            <h3 className="text-lg font-black text-[#254C32] mb-1">
              Editar Datos Personales
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Mantén tus datos actualizados para recibir atención municipal personalizada.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Sector o Corregimiento
                </label>
                <select
                  value={sector}
                  onChange={e => setSector(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3DFBA] text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
                >
                  {sectors.map(sec => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] transition-all shadow-sm mt-3"
              >
                Guardar Cambios
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 text-[#527B45] mx-auto mb-2" />
            <h4 className="text-base font-black text-[#254C32]">
              ¡Datos Actualizados!
            </h4>
          </div>
        )}
      </div>
    </div>
  );
};
