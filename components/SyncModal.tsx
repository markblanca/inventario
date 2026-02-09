
import React, { useState } from 'react';
import { X, Smartphone, QrCode, Copy, CheckCircle2, ArrowRight, CloudLightning, AlertTriangle, ExternalLink } from 'lucide-react';

interface SyncModalProps {
  onClose: () => void;
  syncId: string;
  onIdUpdate: (newId: string) => void;
}

const SyncModal: React.FC<SyncModalProps> = ({ onClose, syncId, onIdUpdate }) => {
  const [copied, setCopied] = useState(false);
  const [manualId, setManualId] = useState('');
  
  const isPreview = window.location.hostname.includes('usercontent.goog') || 
                    window.location.hostname.includes('localhost') ||
                    window.location.hostname.includes('127.0.0.1');
  
  const syncUrl = `${window.location.origin}${window.location.pathname}?sync_id=${syncId}`;
  const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chs=400x400&chl=${encodeURIComponent(syncUrl)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(syncUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyIdOnly = () => {
    navigator.clipboard.writeText(syncId);
    alert('ID de Negocio copiado al portapapeles');
  };

  const handleManualSync = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualId.trim()) {
      if (confirm('¿Quieres conectar este equipo al negocio con ID: ' + manualId + '?')) {
        onIdUpdate(manualId.trim());
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/98 backdrop-blur-xl z-[200] flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white sm:rounded-[48px] w-full max-w-lg min-h-screen sm:min-h-0 overflow-hidden shadow-2xl border border-white/20 flex flex-col">
        
        {/* Cabecera Ultra-Visible */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg">
              <CloudLightning size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tighter text-slate-900 leading-none uppercase">Conectar Equipos</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Sincronización en tiempo real</p>
            </div>
          </div>
          <button onClick={onClose} className="bg-slate-200 p-3 rounded-2xl text-slate-600 hover:bg-slate-300 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-8 flex-1 overflow-y-auto">
          
          {/* SECCIÓN DE ID - AHORA ARRIBA Y MÁS GRANDE */}
          <div className="space-y-4 w-full">
            <div className="bg-indigo-50 p-6 rounded-[32px] border-2 border-indigo-100 text-center relative overflow-hidden group">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] block mb-2">ID ÚNICO DE TU NEGOCIO</span>
              <p className="text-4xl font-black text-indigo-700 tracking-tighter mb-4 select-all">{syncId}</p>
              <button 
                onClick={copyIdOnly}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-md active:scale-95"
              >
                Copiar solo el ID
              </button>
              <div className="absolute top-0 left-0 w-full h-full bg-indigo-600 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none"></div>
            </div>

            <button 
              onClick={handleCopy}
              className={`w-full py-5 rounded-3xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                copied ? 'bg-green-500 text-white' : 'bg-slate-900 text-white hover:bg-black'
              } shadow-2xl shadow-indigo-100 active:scale-95`}
            >
              {copied ? <CheckCircle2 size={20} /> : <Smartphone size={20} />}
              {copied ? '¡ENLACE LISTO!' : 'COPIAR ENLACE DE ACCESO'}
            </button>
          </div>

          {/* Línea Divisoria */}
          <div className="flex items-center gap-4 text-slate-200">
            <div className="h-px flex-1 bg-current"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">O Escanea el Código</span>
            <div className="h-px flex-1 bg-current"></div>
          </div>

          {/* QR Y ALERTAS */}
          {isPreview ? (
            <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-[32px] space-y-4 text-center">
               <div className="bg-amber-100 w-12 h-12 rounded-2xl flex items-center justify-center text-amber-600 mx-auto">
                 <AlertTriangle size={28} />
               </div>
               <div className="space-y-2">
                 <p className="text-sm font-black uppercase text-amber-800">No uses el QR aquí</p>
                 <p className="text-[11px] leading-relaxed text-amber-700 font-medium italic">
                    Este código no funcionará en tu móvil porque estás en el editor. Abre tu enlace de Vercel primero.
                 </p>
               </div>
               <a 
                href="https://vercel.com/dashboard" 
                target="_blank" 
                className="inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-700 transition-all shadow-lg"
               >
                 Abrir App Real <ExternalLink size={14} />
               </a>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center">
              <div className="bg-white p-6 rounded-[48px] border-8 border-slate-50 shadow-inner inline-block">
                <img src={qrUrl} alt="Sync QR" className="w-48 h-48" />
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6 text-center max-w-[200px] leading-relaxed">
                Escanea con la cámara de tu otro equipo para conectar
              </p>
            </div>
          )}

          {/* CONEXIÓN MANUAL ABAJO */}
          <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100 space-y-4">
             <div className="flex items-center gap-3">
               <QrCode size={18} className="text-indigo-600" />
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Unirse a un negocio existente</p>
             </div>
             <form onSubmit={handleManualSync} className="flex gap-2">
                <input 
                    type="text" 
                    placeholder="Escribir ID del otro equipo"
                    value={manualId}
                    onChange={e => setManualId(e.target.value)}
                    className="flex-1 px-5 py-4 rounded-2xl bg-white border border-slate-200 text-sm font-black focus:ring-2 focus:ring-indigo-500 outline-none uppercase placeholder:text-slate-300"
                />
                <button type="submit" className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-700 active:scale-95 transition-all shadow-lg">
                    <ArrowRight size={20} />
                </button>
            </form>
          </div>

        </div>
        
        <div className="p-8 bg-slate-900 text-center text-white">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-40 mb-1">MARKBLANCA SYNC SYSTEM</p>
            <p className="text-[10px] font-bold text-indigo-400">Tus datos viajan seguros y encriptados</p>
        </div>
      </div>
    </div>
  );
};

export default SyncModal;
