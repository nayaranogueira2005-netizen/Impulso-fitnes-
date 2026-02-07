
import React from 'react';
import { SHOP_ITEMS } from '../constants';
import { ShopItem } from '../types';

interface ShopProps {
  onSelectItem: (item: ShopItem) => void;
}

const Shop: React.FC<ShopProps> = ({ onSelectItem }) => {
  return (
    <div className="px-6 py-6 space-y-8 animate-in fade-in duration-500 pb-16">
      <div className="text-center pt-4">
        <h2 className="text-4xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title leading-none">
          IMPULSO <span className="text-[#FF7A00]">SHOP</span>
        </h2>
        <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Equipamiento & Nutrición</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {SHOP_ITEMS.map((item) => (
          <div key={item.id} className="bg-white rounded-[32px] border border-zinc-100 shadow-soft overflow-hidden flex flex-col group">
            <div className="h-64 overflow-hidden bg-zinc-50 relative">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 right-4">
                <span className="bg-[#FF7A00] text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  Oficial
                </span>
              </div>
            </div>
            <div className="p-6 flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="text-sm font-[900] text-[#111111] uppercase italic font-title tracking-tight">{item.name}</h3>
                <p className="text-xl font-[900] text-[#1E40AF] italic">{item.price}</p>
              </div>
              <button 
                onClick={() => onSelectItem(item)}
                className="w-14 h-14 bg-[#111111] text-white rounded-2xl flex items-center justify-center hover:bg-[#FF7A00] transition-colors shadow-lg active:scale-90"
              >
                <i className="fas fa-plus text-lg"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
