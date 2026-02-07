
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="px-6 py-6 space-y-6 animate-in fade-in duration-500 pb-10">
      <div>
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Ayuda & Soporte</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Contacto</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <a href="tel:+34900000000" className="bg-white p-5 rounded-2xl shadow-soft border border-zinc-100 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
            <i className="fas fa-phone-alt"></i>
          </div>
          <span className="text-[10px] font-black text-[#111111] uppercase">Llámanos</span>
        </a>
        <a href="https://wa.me/34000000000" target="_blank" rel="noreferrer" className="bg-white p-5 rounded-2xl shadow-soft border border-zinc-100 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-500 flex items-center justify-center text-lg">
            <i className="fab fa-whatsapp"></i>
          </div>
          <span className="text-[10px] font-black text-[#111111] uppercase">WhatsApp</span>
        </a>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-soft border border-zinc-100">
        <h4 className="text-[#111111] font-black text-sm uppercase italic mb-5">Déjanos tu mensaje</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="NOMBRE COMPLETO"
            className="w-full bg-[#F8FAFC] border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold text-[#111111] placeholder-zinc-300 focus:outline-none focus:border-[#FF7A00] transition-colors"
          />
          <input 
            type="email" 
            placeholder="TU EMAIL"
            className="w-full bg-[#F8FAFC] border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold text-[#111111] placeholder-zinc-300 focus:outline-none focus:border-[#FF7A00] transition-colors"
          />
          <textarea 
            rows={4}
            placeholder="¿CÓMO PODEMOS AYUDARTE?"
            className="w-full bg-[#F8FAFC] border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold text-[#111111] placeholder-zinc-300 focus:outline-none focus:border-[#FF7A00] transition-colors resize-none"
          ></textarea>
          <button 
            type="submit"
            className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
              sent ? 'bg-green-500 text-white' : 'bg-[#FF7A00] text-white shadow-lg shadow-[#FF7A00]/20 active:scale-95'
            }`}
          >
            {sent ? <><i className="fas fa-check mr-2"></i> ¡Enviado!</> : 'Enviar Mensaje'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
