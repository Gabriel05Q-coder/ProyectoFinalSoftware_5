import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Mail, Phone, MapPin, Lock, ChevronLeft, ArrowRight, ShieldCheck } from 'lucide-react';

export const RegisterScreen: React.FC = () => {
  const { setScreen, registerUser } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cedula, setCedula] = useState('');
  const [sector, setSector] = useState('Olá Centro (Cabecera)');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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
    if (!name || !email || !password) {
      setError('Por favor completa todos los campos requeridos (*)');
      return;
    }
    registerUser({ name, email, phone, cedula, sector });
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
        <span className="text-xs text-[#527B45] font-semibold">Registro de Ciudadano</span>
      </div>

      <div className="my-auto py-4">
        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#527B45]">
            Únete a la Comunidad
          </span>
          <h2 className="text-2xl font-black text-[#254C32] leading-tight">
            Crea tu cuenta ciudadana
          </h2>
          <p className="text-xs text-[#4A5D4E] mt-1">
            Participa en consultas, recibe alertas de servicios y realiza reportes en tiempo real.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-2.5 rounded-xl bg-[#DC3545]/10 border border-[#DC3545]/30 text-[#DC3545] text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
              Nombre Completo *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ej. Gabriel Morales"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                Cédula / DNI
              </label>
              <input
                type="text"
                value={cedula}
                onChange={e => setCedula(e.target.value)}
                placeholder="2-740-1234"
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                Teléfono / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="6789-0123"
                  className="w-full pl-8 pr-2.5 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
              Sector / Corregimiento en Olá
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={sector}
                onChange={e => setSector(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              >
                {sectors.map(sec => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
              Correo Electrónico *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vecino@correo.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
              Contraseña *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Al menos 6 caracteres"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E3DFBA] text-xs font-medium text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-2xl bg-[#527B45] text-white font-bold text-sm hover:bg-[#436737] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-card mt-3"
          >
            <span>Crear Mi Cuenta</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="pt-2 pb-4 text-center">
        <p className="text-xs text-gray-600">
          ¿Ya tienes cuenta registrada?{' '}
          <button
            onClick={() => setScreen('login')}
            className="font-extrabold text-[#527B45] hover:underline"
          >
            Iniciar sesión
          </button>
        </p>
      </div>
    </div>
  );
};
