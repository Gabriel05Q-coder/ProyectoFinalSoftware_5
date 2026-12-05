import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Building2, ChevronLeft, Shield } from 'lucide-react';

interface LoginScreenProps {
  onForgotPassword?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onForgotPassword }) => {
  const { setScreen, loginWithCredentials, loginAsCitizen, loginAsAdmin } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Por favor ingresa tu correo electrónico');
      return;
    }
    loginWithCredentials(email, password);
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] flex flex-col justify-between p-6 max-w-md mx-auto select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => setScreen('option')}
          className="p-1.5 -ml-1 text-[#254C32] hover:bg-[#F3F0D9] rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-xs text-[#527B45] font-semibold">Iniciar Sesion 03</span>
      </div>

      {/* Main Container */}
      <div className="my-auto py-4">
        {/* Header Icon & Title matching Figma Screen 3 */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#A8BE83]/30 border border-[#A8BE83] flex items-center justify-center text-[#527B45] mb-3 shadow-xs">
            <Building2 className="w-7 h-7 stroke-[2]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#254C32]">
            Comunidad Inteligente
          </h2>
          <p className="text-xs text-[#4A5D4E] mt-1 max-w-xs">
            Accede a tu portal vecinal y mantente conectado con el Distrito de Olá.
          </p>
        </div>

        {/* Demo fast-login pills for teachers and testers */}
        <div className="mb-5 p-3 rounded-2xl bg-white border border-[#E3DFBA] shadow-xs">
          <span className="text-[10px] font-bold text-[#527B45] uppercase tracking-wider block mb-1.5">
            ⚡ Acceso Rápido para Demostración:
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={loginAsCitizen}
              className="py-1.5 px-2 rounded-xl bg-[#F3F0D9] text-[#254C32] hover:bg-[#EAE5C8] transition-colors truncate"
            >
              👤 Vecino Gabriel
            </button>
            <button
              type="button"
              onClick={loginAsAdmin}
              className="py-1.5 px-2 rounded-xl bg-[#254C32] text-white hover:bg-black transition-colors truncate"
            >
              🏛 Alcaldía / Admin
            </button>
          </div>
        </div>

        {/* Form matching Figma */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-[#DC3545]/10 border border-[#DC3545]/30 text-[#DC3545] text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Email field */}
          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1.5">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="ejemplo@comunidad.com"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#527B45] focus:border-transparent transition-all shadow-xs"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold text-[#254C32] uppercase tracking-wider">
                Contraseña
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[10px] font-bold text-[#527B45] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#527B45] focus:border-transparent transition-all shadow-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1 text-gray-400 hover:text-gray-600 absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-[#527B45] text-white font-bold text-sm hover:bg-[#436737] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-card mt-2"
          >
            <span>Iniciar Sesión</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Social login divider */}
        <div className="relative py-4 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E3DFBA]" />
          </div>
          <span className="relative bg-[#FDFBD4] px-3 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
            O continúa con
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={loginAsCitizen}
            className="py-2.5 px-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-gray-50 flex items-center justify-center gap-2 shadow-xs"
          >
            <span className="font-bold text-[#EA4335]">G</span>
            <span>Google</span>
          </button>
          <button
            type="button"
            onClick={loginAsCitizen}
            className="py-2.5 px-3 rounded-2xl bg-white border border-[#E3DFBA] text-xs font-bold text-[#254C32] hover:bg-gray-50 flex items-center justify-center gap-2 shadow-xs"
          >
            <span className="font-bold text-[#1877F2]">f</span>
            <span>Facebook</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 pb-4 text-center">
        <p className="text-xs text-gray-600">
          ¿No tienes una cuenta?{' '}
          <button
            onClick={() => setScreen('register')}
            className="font-extrabold text-[#527B45] hover:underline"
          >
            Crear cuenta nueva
          </button>
        </p>
      </div>
    </div>
  );
};
