
import React from 'react';
import { COACHES } from '../constants';

const Coaches: React.FC = () => {
  return (
    <div className="px-6 py-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div>
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Nuestro Staff</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Monitores</h2>
      </div>

      <div className="space-y-6">
        {COACHES.map(coach => (
          <div key={coach.id} className="bg-white border border-zinc-100 p-4 rounded-[32px] shadow-soft flex gap-5 items-center">
            <div className="w-28 h-28 rounded-[24px] overflow-hidden flex-shrink-0 shadow-lg border border-zinc-50">
              <img src={coach.imageUrl} alt={coach.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-1">
              <span className="text-[10px] font-black text-[#FF7A00] uppercase tracking-widest italic">{coach.specialty}</span>
              <h3 className="text-lg font-black text-[#111111] uppercase italic font-title leading-tight">{coach.name}</h3>
              <p className="text-zinc-400 text-[11px] leading-tight line-clamp-2 font-medium">{coach.description}</p>
              
              <div className="flex gap-2 pt-2">
                <button className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#1E40AF] transition-colors active:scale-90">
                  <i className="fab fa-instagram text-xs"></i>
                </button>
                <button className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#1E40AF] transition-colors active:scale-90">
                  <i className="fas fa-envelope text-xs"></i>
                </button>
                <button className="px-3 py-1 bg-[#1E40AF] text-white rounded-full text-[9px] font-black uppercase tracking-tighter ml-auto">
                  Contactar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coaches;
