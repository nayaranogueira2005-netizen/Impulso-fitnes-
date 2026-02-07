
import React from 'react';
import { Section } from '../types';

interface HomeProps {
  onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Promo Bar */}
      <div className="bg-[#FF7A00] py-2 px-6 text-center">
        <p className="text-white text-[10px] font-bold uppercase tracking-widest leading-tight">
          Matrícula gratuita para nuevas altas este mes · Impulsa tu cambio ahora en Marín
        </p>
      </div>

      <div className="px-6 py-10 space-y-12">
        {/* Branding & Hero Text */}
        <section className="space-y-2">
          <p className="text-[#FF7A00] text-[11px] font-black uppercase tracking-[0.2em]">
            Tu centro de transformación en Marín
          </p>
          <h2 className="text-[48px] font-[900] text-[#111111] leading-[0.9] tracking-tighter uppercase font-title">
            No es solo gym.<br />
            <span className="text-[#1E40AF]">Es tu</span> <span className="text-[#FF7A00]">cambio.</span>
          </h2>
          <p className="text-[#64748B] text-sm leading-relaxed max-w-[80%] pt-4">
            Instalaciones de primer nivel abiertas las 24 horas. Entrena con la mejor maquinaria y el mejor equipo humano de Marín.
          </p>
        </section>

        {/* Action Buttons Hero */}
        <section className="flex flex-col gap-3">
          <button 
            onClick={() => onNavigate('pricing')}
            className="w-full py-4 bg-[#1E40AF] text-white font-black rounded-lg text-sm uppercase tracking-wider shadow-lg shadow-blue-900/20 active:scale-95 transition-transform"
          >
            Quiero Empezar
          </button>
          <button 
            onClick={() => onNavigate('about')}
            className="w-full py-4 bg-[#F1F5F9] text-[#1E293B] font-black rounded-lg text-sm uppercase tracking-wider active:scale-95 transition-transform"
          >
            Resultados Reales
          </button>
        </section>

        {/* Nutrition Section - Based on new screenshot */}
        <section className="bg-[#0a192f] -mx-6 rounded-t-[40px] overflow-hidden pt-0 shadow-2xl">
          <div className="h-64 w-full">
            <img 
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=600" 
              className="w-full h-full object-cover" 
              alt="Nutrición"
            />
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-1">
              <p className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest italic">
                El combustible de tu cambio
              </p>
              <h3 className="text-3xl font-[900] text-white uppercase italic tracking-tighter leading-none">
                NUTRICIÓN<br />
                <span className="text-[#1E40AF]">INTELIGENTE</span>
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-900/40 flex items-center justify-center text-blue-400">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div>
                  <h4 className="text-white text-xs font-black uppercase tracking-wide">ANTROPOMETRÍA</h4>
                  <p className="text-zinc-500 text-[10px] uppercase">Medición de grasa y masa muscular cada mes.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-900/40 flex items-center justify-center text-orange-500">
                  <i className="fas fa-utensils"></i>
                </div>
                <div>
                  <h4 className="text-white text-xs font-black uppercase tracking-wide">DIETAS ADAPTADAS</h4>
                  <p className="text-zinc-500 text-[10px] uppercase">Comer bien sin pasar hambre ni ansiedad.</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => onNavigate('contact')}
              className="w-full py-4 border-2 border-[#1E40AF] text-white font-black rounded-xl text-xs uppercase tracking-widest hover:bg-[#1E40AF] transition-colors"
            >
              MÁS INFORMACIÓN
            </button>
          </div>
        </section>

        {/* Featured Image - From screenshot style */}
        <section className="relative rounded-3xl overflow-hidden shadow-2xl pt-4">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600" 
            alt="Instalaciones" 
            className="w-full h-56 object-cover"
          />
          <button className="absolute bottom-4 right-4 w-12 h-12 bg-[#111111] text-white rounded-full flex items-center justify-center">
            <i className="fas fa-camera"></i>
          </button>
        </section>
      </div>
    </div>
  );
};

export default Home;
