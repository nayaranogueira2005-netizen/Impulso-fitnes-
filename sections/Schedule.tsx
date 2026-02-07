
import React, { useState } from 'react';
import { SCHEDULE, ACTIVITIES, COACHES } from '../constants';

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const Schedule: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('Lunes');

  const filteredItems = SCHEDULE.filter(item => item.day === selectedDay);

  return (
    <div className="px-6 py-6 space-y-6 animate-in fade-in slide-in-from-left-4 duration-500 pb-10">
      <div>
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Planificación</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Horarios</h2>
      </div>

      {/* Day Selector - Orange Active */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
              selectedDay === day 
              ? 'bg-[#FF7A00] text-white shadow-lg shadow-[#FF7A00]/30' 
              : 'bg-white text-zinc-400 border border-zinc-100 shadow-soft'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => {
            const activity = ACTIVITIES.find(a => a.id === item.activityId);
            const coach = COACHES.find(c => c.id === item.coachId);
            return (
              <div key={item.id} className="flex gap-4 items-center">
                <div className="w-16 text-right">
                  <span className="text-sm font-black text-[#111111]">{item.time}</span>
                </div>
                <div className="flex-1 bg-white border border-zinc-100 p-4 rounded-2xl shadow-soft flex justify-between items-center group">
                  <div>
                    <h4 className="font-black text-[#111111] text-sm uppercase italic group-hover:text-[#FF7A00] transition-colors">{activity?.name}</h4>
                    <p className="text-[10px] text-zinc-400 font-bold uppercase">{coach?.name}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-[#FF7A00]/20 overflow-hidden shadow-inner">
                    <img src={coach?.imageUrl} className="w-full h-full object-cover" alt="" />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center text-zinc-300">
            <i className="far fa-calendar-times text-5xl mb-3 opacity-10"></i>
            <p className="text-xs font-black uppercase tracking-widest">No hay clases programadas</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;
