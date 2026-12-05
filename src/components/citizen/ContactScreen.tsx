import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import { Mail, Phone, User, MessageSquare, Send, CheckCircle2, AlertCircle, Building2, MapPin } from 'lucide-react';

interface ContactScreenProps {
  onOpenNotifications: () => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onOpenNotifications }) => {
  const { setScreen, addNotification } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  // Form Validation applying Section 3.5 UTP criteria
  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'El nombre completo es obligatorio.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Por favor ingresa un correo electrónico válido.';
    }

    if (!subject.trim()) {
      newErrors.subject = 'El asunto es obligatorio.';
    }

    if (!message.trim() || message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitted(true);
    addNotification({
      title: 'Mensaje de Contacto Enviado',
      message: `Gracias ${fullName}, la administración municipal de Olá responderá a ${email}.`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio'
    });
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        showBack
        onBack={() => setScreen('home')}
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-4xl mx-auto px-4 pt-3 space-y-4">
        <div>
          <span className="text-[11px] font-bold text-[#527B45] uppercase tracking-wider">
            Atención Ciudadana
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
            Contáctanos / Mesa de Ayuda
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5D4E] mt-0.5">
            Envía tus dudas, sugerencias o requerimientos especiales directamente a la administración municipal de Olá.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Contact Details Card */}
          <div className="md:col-span-1 space-y-3">
            <div className="bg-white rounded-3xl p-5 border border-[#E3DFBA] shadow-card space-y-4">
              <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider border-b border-gray-100 pb-2">
                Información Institucional
              </h3>

              <div className="space-y-3 text-xs text-[#254C32]">
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#527B45] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Alcaldía Municipal de Olá</strong>
                    <span className="text-gray-500">Edificio de la Junta Comunal Central</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#527B45] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Dirección:</strong>
                    <span className="text-gray-500">Calle Principal frente al Parque Central, Olá, Coclé</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#527B45] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Teléfono Central:</strong>
                    <span className="text-gray-500">+507 997-8102</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#527B45] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Correo Oficial:</strong>
                    <span className="text-gray-500">contacto@ola.gob.pa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card (Box Model & Validations Requirement) */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <h3 className="text-sm font-black text-[#254C32] uppercase tracking-wider mb-2">
                    Formulario de Contacto Directo
                  </h3>

                  {/* Nombre completo */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                      Nombre Completo *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        placeholder="Ej. Gabriel Morales"
                        className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-xs text-[#254C32] focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30'
                            : 'border-[#E3DFBA] focus:ring-[#527B45]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Correo y Teléfono en dos columnas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                        Correo Electrónico *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          placeholder="correo@ejemplo.com"
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-xs text-[#254C32] focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30'
                              : 'border-[#E3DFBA] focus:ring-[#527B45]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[10px] text-rose-500 font-bold mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                        Teléfono (Opcional)
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          placeholder="6800-0000"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E3DFBA] text-xs text-[#254C32] focus:outline-none focus:ring-2 focus:ring-[#527B45]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Asunto */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                      Asunto *
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      placeholder="Ej. Consulta sobre solicitud de certificado de paz y salvo"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-[#254C32] focus:outline-none focus:ring-2 ${
                        errors.subject
                          ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30'
                          : 'border-[#E3DFBA] focus:ring-[#527B45]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#254C32] uppercase tracking-wider mb-1">
                      Mensaje Detallado *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Escribe tu mensaje con claridad..."
                      className={`w-full p-3.5 rounded-xl border text-xs text-[#254C32] focus:outline-none focus:ring-2 resize-none ${
                        errors.message
                          ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30'
                          : 'border-[#E3DFBA] focus:ring-[#527B45]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Botón de envío */}
                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-2xl bg-[#527B45] text-white font-bold text-xs hover:bg-[#436737] shadow-card transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar Mensaje a la Administración</span>
                  </button>
                </form>
              ) : (
                /* Mensaje de confirmación (UTP Requirement) */
                <div className="py-8 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
                  </div>
                  <h3 className="text-xl font-black text-[#254C32]">
                    ¡Mensaje Recibido!
                  </h3>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                    Hemos registrado tu comunicación con éxito. Un funcionario municipal revisará tu solicitud y se pondrá en contacto al correo <span className="font-bold text-[#254C32]">{email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737]"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
