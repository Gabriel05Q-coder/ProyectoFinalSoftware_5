import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Trash2, Plus, Minus, CheckCircle2, ShoppingBag, FileText, Printer } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, checkoutCart } = useApp();
  const [checkoutResult, setCheckoutResult] = useState<{ folio: string; total: number } | null>(null);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.procedure.fee * item.quantity, 0);

  const handleCheckout = () => {
    const res = checkoutCart();
    setCheckoutResult({ folio: res.folio, total: res.total });
  };

  const handleClose = () => {
    setCheckoutResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-[#527B45]/15 text-[#527B45] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#254C32]">
                Solicitudes y Trámites
              </h3>
              <p className="text-[11px] text-gray-500">Carrito de servicios comunitarios de Olá</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!checkoutResult ? (
          <>
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-gray-400">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p className="text-sm font-bold text-gray-600">Tu carrito de solicitudes está vacío</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Selecciona un trámite como Paz y Salvo o Permisos desde el panel de servicios.
                  </p>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={item.procedure.id}
                    className="p-3 rounded-2xl border border-gray-100 bg-[#FDFBD4]/30 flex items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-[#254C32] truncate">
                        {item.procedure.title}
                      </h4>
                      <span className="text-[11px] font-bold text-[#527B45]">
                        ${item.procedure.fee.toFixed(2)} c/u
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-white border border-[#E3DFBA] rounded-xl px-2 py-1">
                        <button
                          onClick={() => updateCartQuantity(item.procedure.id, -1)}
                          className="p-0.5 text-gray-500 hover:text-black"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black px-1">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.procedure.id, 1)}
                          className="p-0.5 text-gray-500 hover:text-black"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.procedure.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Total and Checkout button (UTP requirement) */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Tasa de procesamiento municipal:</span>
                    <span>$0.00 (Exonerado)</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-[#254C32] pt-1 border-t border-gray-200">
                    <span>Total a Pagar / Tramitar:</span>
                    <span>${total.toFixed(2)} USD</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={clearCart}
                    className="py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    Vaciar
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#527B45] text-white text-xs font-extrabold hover:bg-[#436737] shadow-card transition-all active:scale-98"
                  >
                    Confirmar y Finalizar Operación
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Confirmation Receipt (UTP Requirement) */
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#527B45] bg-[#527B45]/10 px-3 py-1 rounded-full">
                ¡Operación Confirmada con Éxito!
              </span>
              <h3 className="text-xl font-black text-[#254C32] mt-2">
                Solicitud Tramitada
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Tu solicitud ha sido radicada formalmente ante la Tesorería Municipal de Olá.
              </p>
            </div>

            {/* Receipt Box */}
            <div className="bg-[#FDFBD4]/70 p-4 rounded-2xl border border-[#E3DFBA] text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Número de Folio:</span>
                <strong className="text-[#254C32] font-mono font-black">{checkoutResult.folio}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Liquidado:</span>
                <strong className="text-[#527B45] font-black">${checkoutResult.total.toFixed(2)} USD</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fecha y Hora:</span>
                <span className="text-gray-700">{new Date().toLocaleString('es-PA', { dateStyle: 'short', timeStyle: 'short', hour12: true })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Lugar de Retiro:</span>
                <span className="text-gray-700">Edificio Municipal de Olá o Descarga Digital</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 px-3 rounded-xl border border-[#E3DFBA] text-[#254C32] text-xs font-bold hover:bg-[#F3F0D9] flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Recibo</span>
              </button>
              <button
                onClick={handleClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737]"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
