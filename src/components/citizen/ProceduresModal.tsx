import React from 'react';
import { useApp } from '../../context/AppContext';
import { MunicipalProcedure } from '../../types';
import { X, FileText, ShoppingBag, CheckCircle2, Clock, DollarSign, Building } from 'lucide-react';

interface ProceduresModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCart: () => void;
}

export const ProceduresModal: React.FC<ProceduresModalProps> = ({
  isOpen,
  onClose,
  onOpenCart
}) => {
  const { procedures, addToCart, cart } = useApp();

  if (!isOpen) return null;

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileText className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Trámites y Solicitudes Municipales
              </h3>
              <p className="text-[11px] text-gray-500">Gestión en línea de servicios y permisos de Olá</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="relative p-2 rounded-xl bg-[#F3F0D9] text-[#254C32] hover:bg-[#EAE5C8]"
              title="Ver carrito de trámites"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#527B45] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* List of Procedures */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5">
          {procedures.map(proc => {
            const inCart = cart.find(c => c.procedure.id === proc.id);
            return (
              <div
                key={proc.id}
                className="p-4 rounded-2xl border border-[#E3DFBA] bg-[#FDFBD4]/30 hover:bg-[#FDFBD4]/60 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#A8BE83]/30 text-[#254C32] text-[10px] font-extrabold uppercase tracking-wider">
                      {proc.category}
                    </span>
                    <span className="text-sm font-black text-[#527B45]">
                      ${proc.fee.toFixed(2)} USD
                    </span>
                  </div>

                  <h4 className="text-sm font-black text-[#254C32]">
                    {proc.title}
                  </h4>
                  <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                    {proc.description}
                  </p>

                  <div className="mt-2 text-[11px] text-gray-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#527B45]" />
                      <span>Tiempo estimado: {proc.deliveryDays} día(s) hábil(es)</span>
                    </div>
                    <div>
                      <strong>Requisitos:</strong> {proc.requirements.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Disponible en Línea
                  </span>

                  <button
                    onClick={() => addToCart(proc, 1)}
                    className="py-1.5 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] active:scale-95 transition-all shadow-xs flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{inCart ? `Agregar más (${inCart.quantity})` : 'Solicitar Trámite'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <span className="text-xs text-gray-600 font-medium">
            {cartCount} trámite(s) en tu solicitud
          </span>
          <button
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="px-5 py-2.5 rounded-xl bg-[#254C32] text-white text-xs font-bold hover:bg-black transition-all shadow-card flex items-center gap-2"
          >
            <span>Ver Resumen de Solicitud</span>
          </button>
        </div>
      </div>
    </div>
  );
};
