import React, { useState } from 'react';
import { Mail, CheckCircle2, X } from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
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

        {!submitted ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#527B45]/15 flex items-center justify-center text-[#527B45] mb-3">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-[#254C32] mb-1">
              Recuperar Contraseña
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              Ingresa el correo electrónico asociado a tu cuenta ciudadana y te enviaremos un enlace seguro para restablecerla.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#254C32] uppercase mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="ejemplo@comunidad.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DFBA] text-xs focus:outline-none focus:ring-2 focus:ring-[#527B45]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] transition-all"
              >
                Enviar Enlace de Recuperación
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-[#527B45] mx-auto mb-3" />
            <h3 className="text-base font-black text-[#254C32] mb-1">
              ¡Instrucciones enviadas!
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              Hemos enviado las instrucciones a <span className="font-bold text-[#254C32]">{email}</span>. Revisa tu bandeja de entrada o spam.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold"
            >
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
