
import React, { useState } from 'react';

interface ActionFormProps {
  title: string;
  subtitle: string;
  itemTitle: string;
  itemPrice?: string;
  buttonText: string;
  onClose: () => void;
}

const ActionForm: React.FC<ActionFormProps> = ({ title, subtitle, itemTitle, itemPrice, buttonText, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(onClose, 2500);
  };

  return (
    <div className="absolute inset-0 z-[60] flex items-end animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500">
        <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mb-8" />
        
        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center text-3xl mx-auto shadow-lg shadow-green-500/20">
              <i className="fas fa-check"></i>
            </div>
            <h3 className="text-2xl font-black text-[#111111] uppercase italic font-title">¡Solicitud Enviada!</h3>
            <p className="text-zinc-500 text-sm">Nos pondremos en contacto contigo en unos minutos.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">{subtitle}</p>
              <h2 className="text-3xl font-[900] text-[#111111] uppercase italic tracking-tighter font-title leading-none">{title}</h2>
            </div>

            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-zinc-100 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black text-[#1E40AF] uppercase tracking-tighter">Seleccionado:</p>
                <h4 className="text-lg font-black text-[#111111] uppercase italic font-title">{itemTitle}</h4>
              </div>
              {itemPrice && (
                <span className="text-xl font-black text-[#FF7A00] italic">{itemPrice}</span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" required placeholder="NOMBRE Y APELLIDOS"
                className="w-full bg-[#F2F2F2] border-none rounded-xl px-4 py-4 text-xs font-bold text-[#111111] placeholder-zinc-400 focus:ring-2 focus:ring-[#FF7A00]"
              />
              <input 
                type="tel" required placeholder="TELÉFONO DE CONTACTO"
                className="w-full bg-[#F2F2F2] border-none rounded-xl px-4 py-4 text-xs font-bold text-[#111111] placeholder-zinc-400 focus:ring-2 focus:ring-[#FF7A00]"
              />
              <input 
                type="email" required placeholder="CORREO ELECTRÓNICO"
                className="w-full bg-[#F2F2F2] border-none rounded-xl px-4 py-4 text-xs font-bold text-[#111111] placeholder-zinc-400 focus:ring-2 focus:ring-[#FF7A00]"
              />
              
              <p className="text-[9px] text-zinc-400 leading-tight">
                Al hacer clic aceptas nuestra política de privacidad y condiciones de servicio.
              </p>

              <button 
                type="submit"
                className="w-full py-4 bg-[#FF7A00] text-white font-black rounded-xl text-sm uppercase tracking-widest shadow-lg shadow-orange-500/20 active:scale-95 transition-transform mt-4"
              >
                {buttonText}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionForm;
