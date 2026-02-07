
import React from 'react';
import { SHOP_ITEMS } from '../constants';
import { ShopItem } from '../types';

interface ShopProps {
  onSelectItem: (item: ShopItem) => void;
}

const Shop: React.FC<ShopProps> = ({ onSelectItem }) => {
  return (
    <div className="px-6 py-6 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="text-center pt-4">
        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic font-title leading-none">
          IMPULSO <span className="text-[#f97316]">SHOP</span>
        </h2>
        <p className="text-slate-400 text-[10px] font-extrabold uppercase tracking-[0.2em] mt-2">Suplementación & Merchandising</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {SHOP_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-[2.5rem] border border-slate-100 shadow-soft p-8 flex flex-col items-center text-center group active:scale-[0.98] transition-all hover:border-[#f97316]/30"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-blue-600 text-3xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <i className={item.icon || 'fas fa-box'}></i>
            </div>
            
            <h3 className="text-lg font-black text-slate-900 uppercase italic font-title tracking-tight mb-1">
              {item.name}
            </h3>
            
            <p className="text-xs text-slate-400 mb-4 italic font-medium">
              {item.description}
            </p>
            
            <div className="flex flex-col items-center gap-4 w-full">
              <p className="text-3xl font-black text-slate-900 leading-none">{item.price}</p>
              
              <button 
                onClick={() => onSelectItem(item)}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#f97316] transition-colors shadow-lg active:scale-95"
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Info Card - Pro Style */}
      <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-xl">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500">
            <i className="fas fa-truck-fast"></i>
          </div>
          <h4 className="font-black uppercase italic text-sm tracking-tight">Recogida Express</h4>
        </div>
        <p className="text-slate-400 text-[10px] uppercase font-bold leading-relaxed">
          Haz tu pedido hoy y recógelo en la recepción de Jaime Janer 42 sin esperas.
        </p>
      </div>
    </div>
  );
};

export default Shop;
