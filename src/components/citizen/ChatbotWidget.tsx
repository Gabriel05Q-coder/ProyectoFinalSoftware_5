import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  HelpCircle,
  Truck,
  Droplets,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const ChatbotWidget: React.FC = () => {
  const { isChatbotOpen, setIsChatbotOpen, wasteStatus, serviceNotices, setScreen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: '¡Hola, vecino! 👋 Soy OláBot, el asistente virtual del Distrito de Olá. ¿En qué puedo orientarte hoy sobre servicios públicos, basura, agua o reportes?',
      time: 'Ahora'
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isChatbotOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatbotOpen]);

  // Keyword Matching Engine (Requirement UTP Section 4.4)
  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('basura') || q.includes('recoleccion') || q.includes('camion') || q.includes('desecho')) {
      return `🚚 Recolección de Basura en Olá:
El camión está actualmente "${wasteStatus.truckStatus}". Próxima fecha para el sector centro: ${wasteStatus.nextDate} (${wasteStatus.wasteType}). Recuerda sacar las bolsas 15 minutos antes.`;
    }

    if (q.includes('agua') || q.includes('corte') || q.includes('idaan') || q.includes('fuga') || q.includes('tuberia')) {
      return `💧 Avisos de Agua Potable:
Existe un mantenimiento programado de tuberías en Calle Principal hoy de 02:00 PM a 05:00 PM. Si ves una fuga, puedes registrar un reporte con fotografía en la sección de Reportes.`;
    }

    if (q.includes('reporte') || q.includes('queja') || q.includes('problema') || q.includes('hueco') || q.includes('bache') || q.includes('luminaria') || q.includes('lampara')) {
      return `📸 Reportes Ciudadanos:
Puedes informarnos sobre baches, bombillas dañadas o basura acumulada tocando el botón "Reportes" en la barra inferior. El sistema captura la ubicación GPS y notifica a la cuadrilla municipal.`;
    }

    if (q.includes('reunion') || q.includes('asamblea') || q.includes('junta') || q.includes('comite')) {
      return `📅 Reuniones Comunitarias:
La próxima "Asamblea General Anual 2026" se llevará a cabo el Sábado 24 de Agosto a las 10:00 AM en el Salón de Usos Múltiples. Puedes confirmar tu asistencia en el módulo de Reuniones.`;
    }

    if (q.includes('tramite') || q.includes('paz y salvo') || q.includes('costo') || q.includes('precio') || q.includes('cancha')) {
      return `📄 Trámites Municipales:
El certificado de Paz y Salvo Municipal cuesta $2.50 USD y se entrega en 24 horas. El permiso de uso de canchas comunales tiene un costo simbólico de $5.00 USD. Puedes solicitarlos en la sección de Servicios.`;
    }

    if (q.includes('horario') || q.includes('oficina') || q.includes('telefono') || q.includes('contacto') || q.includes('alcaldia')) {
      return `🏛 Alcaldía de Olá:
Horario de atención: Lunes a Viernes de 8:00 AM a 4:00 PM. Teléfono: +507 997-8102. Ubicación: Calle Principal frente a la Plaza Central.`;
    }

    if (q.includes('hola') || q.includes('buenos dias') || q.includes('buenas tardes')) {
      return '¡Hola! Qué gusto saludarte. ¿Deseas consultar sobre la recolección de basura, avisos de agua, cómo hacer un reporte o las reuniones vecinales?';
    }

    if (q.includes('gracias') || q.includes('chao') || q.includes('adios')) {
      return '¡Con mucho gusto! Estoy para servirte. ¡Juntos construimos un Olá más limpio y ordenado!';
    }

    return 'Entiendo. Para brindarte la mejor información sobre el Distrito de Olá, puedes preguntarme sobre: "horario de basura", "avisos de agua", "cómo hacer un reporte", "próximas reuniones" o "trámites y paz y salvo".';
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const reply = getBotResponse(text);
      const botMsg: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  const quickPills = [
    '¿A qué hora pasa la basura?',
    '¿Hay cortes de agua hoy?',
    '¿Cómo hago un reporte con foto?',
    '¿Dónde queda la alcaldía?'
  ];

  return (
    <>
      {/* Floating Action Button Available on all screens */}
      {!isChatbotOpen && (
        <button
          onClick={() => setIsChatbotOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 p-3.5 rounded-full bg-[#254C32] text-white shadow-xl hover:bg-[#183321] active:scale-95 transition-all flex items-center gap-2 group ring-4 ring-[#527B45]/20"
          aria-label="Abrir asistente comunitario"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-[#A8BE83]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#527B45] ring-2 ring-white animate-pulse" />
          </div>
          <span className="hidden sm:inline text-xs font-bold pr-1">
            OláBot
          </span>
        </button>
      )}

      {/* Chat Window in Bubbles format (UTP Requirement) */}
      {isChatbotOpen && (
        <div className="fixed bottom-20 md:bottom-6 right-2 sm:right-6 z-50 w-[95vw] sm:w-[380px] h-[520px] max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-[#E3DFBA] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#254C32] text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#A8BE83]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black flex items-center gap-1.5">
                  <span>OláBot Comunitario</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </h3>
                <p className="text-[10px] text-gray-300">Asistente Virtual del Distrito de Olá</p>
              </div>
            </div>

            <button
              onClick={() => setIsChatbotOpen(false)}
              className="p-1.5 text-gray-300 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions Ribbon */}
          <div className="bg-[#FDFBD4]/70 border-b border-[#E3DFBA] p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {quickPills.map((pill, i) => (
              <button
                key={i}
                onClick={() => handleSend(pill)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E3DFBA] text-[10px] font-bold text-[#254C32] hover:bg-[#F3F0D9] whitespace-nowrap shadow-2xs"
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Messages Flow in Bubbles */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-gray-50/50 text-xs">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#527B45] text-white flex items-center justify-center shrink-0 text-[10px] font-black">
                    OB
                  </div>
                )}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl leading-relaxed whitespace-pre-line shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#527B45] text-white rounded-tr-none'
                      : 'bg-white text-[#254C32] border border-[#E3DFBA] rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`text-[9px] block text-right mt-1 opacity-70 ${
                      msg.sender === 'user' ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white border-t border-gray-100 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Escribe tu consulta o palabra clave..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E3DFBA] text-xs focus:outline-none focus:ring-2 focus:ring-[#527B45]"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-[#527B45] text-white hover:bg-[#436737] transition-colors"
              aria-label="Enviar mensaje"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
