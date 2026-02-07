
import React from 'react';
import { ACTIVITIES } from '../constants';
import { Activity } from '../types';

interface ClassesProps {
  onSelectActivity: (activity: Activity) => void;
}

const Classes: React.FC<ClassesProps> = ({ onSelectActivity }) => {
  return (
    <div className="px-6 py-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="mb-2">
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Entrenamientos</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Actividades</h2>
      </div>

      <div className="space-y-5">
        {ACTIVITIES.map((activity) => (
          <div key={activity.id} className="bg-white rounded-2xl overflow-hidden shadow-soft border border-zinc-100">
            <div className="h-40 relative">
              <img src={activity.imageUrl} alt={activity.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-[#FF7A00] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                  {activity.intensity}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-black text-[#111111] uppercase italic font-title">{activity.name}</h3>
                <span className="text-[11px] font-bold text-zinc-400 uppercase">
                  <i className="far fa-clock text-[#FF7A00] mr-1"></i> {activity.duration}
                </span>
              </div>
              <p className="text-[#64748B] text-xs leading-relaxed">{activity.description}</p>
              <button 
                onClick={() => onSelectActivity(activity)}
                className="mt-4 w-full py-2.5 border-2 border-[#FF7A00] text-[#FF7A00] font-black rounded-lg text-[11px] uppercase tracking-wider hover:bg-[#FF7A00] hover:text-white transition-all"
              >
                Reservar Clase
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Classes;
