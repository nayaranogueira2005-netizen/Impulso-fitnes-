
import React from 'react';

const Location: React.FC = () => {
  return (
    <div className="px-6 py-6 space-y-6 animate-in fade-in duration-500 pb-10">
      <div>
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Impulso Marín</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Ubicación</h2>
      </div>

      <div className="bg-white border border-zinc-100 rounded-[32px] overflow-hidden shadow-soft">
        <div className="h-72 relative bg-zinc-800 flex items-center justify-center">
          {/* Map showing Rua Jaime Janer 42, Marín */}
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v11/static/pin-s+ff7a00(-2.416,42.345)/-2.416,42.345,16/600x400?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGV4YW1wbGUifQ')] bg-cover"></div>
          
          <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg border border-zinc-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-[#111111]">Rúa Jaime Janer, 42</p>
              <p className="text-[9px] text-[#1E40AF] font-bold">Ampliar el mapa</p>
            </div>
          </div>

          <button className="absolute bottom-4 right-4 w-12 h-12 bg-[#111111] text-white rounded-full flex items-center justify-center">
            <i className="fas fa-camera"></i>
          </button>
        </div>
        
        <div className="p-8">
          <h3 className="text-[#111111] font-black uppercase italic mb-1">Impulso Fitness Marín</h3>
          <p className="text-zinc-500 text-xs mb-6">Tu centro de transformación abierto 24 horas en el corazón de Marín.</p>
          
          <div className="flex gap-3">
            <button className="flex-1 py-4 bg-[#1E40AF] text-white rounded-xl font-black flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider">
              <i className="fas fa-directions"></i>
              Cómo llegar
            </button>
            <button className="flex-1 py-4 bg-[#F1F5F9] text-[#111111] rounded-xl font-black flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider">
              <i className="fas fa-map"></i>
              Mapas
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#0a192f] p-8 rounded-[32px] text-white shadow-xl">
        <h4 className="font-[900] uppercase italic mb-6 tracking-tight">Horario de Staff</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-zinc-400 uppercase font-bold">Lunes - Viernes</span>
            <span className="text-[#FF7A00] font-[900]">09:00 - 21:00</span>
          </div>
          <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
            <span className="text-zinc-400 uppercase font-bold">Instalaciones</span>
            <span className="text-white font-[900] px-3 py-1 bg-green-500 rounded-full text-[10px]">ABIERTAS 24H</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
