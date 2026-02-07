
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="px-6 py-6 space-y-8 animate-in fade-in duration-500 pb-16">
      <div>
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Nuestra Historia</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Impulso Fitness</h2>
        <p className="text-zinc-500 text-sm">Más que un centro, tu comunidad de cambio.</p>
      </div>

      <div className="relative rounded-[32px] overflow-hidden aspect-video shadow-2xl">
        <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600" alt="Interior Impulso" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <button className="w-16 h-16 rounded-full bg-[#FF7A00]/90 text-white flex items-center justify-center backdrop-blur-sm animate-pulse shadow-xl">
            <i className="fas fa-play ml-1"></i>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-[#64748B] text-sm leading-relaxed">
          En Impulso Fitness Marín, nuestra misión es transformar vidas a través del movimiento. Con instalaciones abiertas las 24 horas y equipamiento de última generación, te ofrecemos el espacio perfecto para superar tus límites.
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-soft">
            <h5 className="text-[#FF7A00] font-black text-2xl tracking-tighter italic font-title">+1000m²</h5>
            <p className="text-zinc-400 text-[10px] uppercase font-black tracking-widest">Instalaciones</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-soft">
            <h5 className="text-[#FF7A00] font-black text-2xl tracking-tighter italic font-title">24/7</h5>
            <p className="text-zinc-400 text-[10px] uppercase font-black tracking-widest">Acceso Total</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-soft">
            <h5 className="text-[#1E40AF] font-black text-2xl tracking-tighter italic font-title">+40</h5>
            <p className="text-zinc-400 text-[10px] uppercase font-black tracking-widest">G-Classes</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-soft">
            <h5 className="text-[#1E40AF] font-black text-2xl tracking-tighter italic font-title">Elite</h5>
            <p className="text-zinc-400 text-[10px] uppercase font-black tracking-widest">Coaching</p>
          </div>
        </div>

        <div className="bg-[#0a192f] p-8 rounded-[32px] shadow-xl text-white">
          <h4 className="font-black uppercase italic mb-4 flex items-center gap-3 tracking-tight">
            <i className="fas fa-medal text-[#FF7A00]"></i>
            Nuestro Compromiso
          </h4>
          <ul className="space-y-4">
            {[
              'Atención personalizada por expertos', 
              'Ambiente motivador y profesional', 
              'Equipamiento renovado constantemente', 
              'Seguimiento digital de tu progreso'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-xs text-zinc-300 font-medium">
                <i className="fas fa-check-circle text-[#FF7A00] mt-0.5"></i>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
