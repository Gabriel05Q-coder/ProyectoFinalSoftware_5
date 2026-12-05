import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, Newspaper, Calendar, Truck, FileText, ChevronRight } from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const { news, meetings, procedures, reports, setScreen, setSelectedNews, setSelectedMeeting, setSelectedReport } = useApp();
  const [term, setTerm] = useState('');

  if (!isOpen) return null;

  const filteredNews = term
    ? news.filter(n => n.title.toLowerCase().includes(term.toLowerCase()) || n.summary.toLowerCase().includes(term.toLowerCase()))
    : [];

  const filteredMeetings = term
    ? meetings.filter(m => m.title.toLowerCase().includes(term.toLowerCase()) || m.description.toLowerCase().includes(term.toLowerCase()))
    : [];

  const filteredProcedures = term
    ? procedures.filter(p => p.title.toLowerCase().includes(term.toLowerCase()) || p.description.toLowerCase().includes(term.toLowerCase()))
    : [];

  const filteredReports = term
    ? reports.filter(r => r.type.toLowerCase().includes(term.toLowerCase()) || r.description.toLowerCase().includes(term.toLowerCase()) || r.code.toLowerCase().includes(term.toLowerCase()))
    : [];

  const totalResults = filteredNews.length + filteredMeetings.length + filteredProcedures.length + filteredReports.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-hidden shadow-modal border border-[#E3DFBA] flex flex-col mt-8">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#527B45] shrink-0" />
          <input
            type="text"
            autoFocus
            value={term}
            onChange={e => setTerm(e.target.value)}
            placeholder="Buscar noticias, reuniones, trámites o reportes..."
            className="flex-1 text-sm font-medium text-[#254C32] focus:outline-none placeholder-gray-400"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-black rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {!term ? (
            <div className="py-8 text-center text-gray-400 text-xs">
              Escribe una palabra clave como "parque", "agua", "asamblea" o "paz y salvo".
            </div>
          ) : totalResults === 0 ? (
            <div className="py-8 text-center text-gray-400 text-xs font-semibold">
              No se encontraron coincidencias para "{term}".
            </div>
          ) : (
            <>
              {/* News results */}
              {filteredNews.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-[#527B45] flex items-center gap-1.5">
                    <Newspaper className="w-3.5 h-3.5" />
                    <span>Noticias ({filteredNews.length})</span>
                  </h4>
                  {filteredNews.map(n => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setSelectedNews(n);
                        setScreen('news');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl hover:bg-[#FDFBD4] border border-gray-100 cursor-pointer flex justify-between items-center text-xs"
                    >
                      <div>
                        <strong className="text-[#254C32] block">{n.title}</strong>
                        <span className="text-[10px] text-gray-400">{n.date} · {n.category}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Meetings results */}
              {filteredMeetings.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-[#527B45] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Reuniones ({filteredMeetings.length})</span>
                  </h4>
                  {filteredMeetings.map(m => (
                    <div
                      key={m.id}
                      onClick={() => {
                        setSelectedMeeting(m);
                        setScreen('meetings');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl hover:bg-[#FDFBD4] border border-gray-100 cursor-pointer flex justify-between items-center text-xs"
                    >
                      <div>
                        <strong className="text-[#254C32] block">{m.title}</strong>
                        <span className="text-[10px] text-gray-400">{m.date} · {m.time}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Procedures results */}
              {filteredProcedures.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-[#527B45] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Trámites ({filteredProcedures.length})</span>
                  </h4>
                  {filteredProcedures.map(p => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setScreen('services');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl hover:bg-[#FDFBD4] border border-gray-100 cursor-pointer flex justify-between items-center text-xs"
                    >
                      <div>
                        <strong className="text-[#254C32] block">{p.title}</strong>
                        <span className="text-[10px] text-emerald-700 font-bold">${p.fee.toFixed(2)} USD</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Reports results */}
              {filteredReports.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-[#527B45] flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Reportes ({filteredReports.length})</span>
                  </h4>
                  {filteredReports.map(r => (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedReport(r);
                        setScreen('my_reports');
                        onClose();
                      }}
                      className="p-2.5 rounded-xl hover:bg-[#FDFBD4] border border-gray-100 cursor-pointer flex justify-between items-center text-xs"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-gray-400">{r.code}</span>
                        <strong className="text-[#254C32] block">{r.type}</strong>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
