
import React from 'react';
import { PLANS } from '../constants';
import { Plan } from '../types';

interface PricingProps {
  onSelectPlan: (plan: Plan) => void;
}

const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  return (
    <div className="px-6 py-8 space-y-8 animate-in fade-in duration-500 pb-16">
      <div className="text-center">
        <span className="text-[#FF7A00] text-[10px] font-black uppercase tracking-widest">Planes de Acceso</span>
        <h2 className="text-3xl font-[900] text-[#111111] uppercase tracking-tighter italic font-title">Tarifas Impulso</h2>
      </div>

      <div className="space-y-10">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`relative rounded-[32px] p-8 shadow-xl border ${plan.dark ? 'bg-[#0a192f] border-blue-900/50' : 'bg-white border-zinc-100'}`}>
            {plan.recommended && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF7A00] text-white text-[10px] font-black px-6 py-1.5 rounded-full uppercase tracking-widest">
                Recomendado
              </div>
            )}
            
            <div className="space-y-1 mb-6">
              <h3 className={`text-2xl font-[900] italic tracking-tight ${plan.dark ? 'text-white' : 'text-[#1E40AF]'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span className={`text-5xl font-[900] tracking-tighter ${plan.dark ? 'text-white' : 'text-[#111111]'}`}>{plan.price}</span>
                {plan.perPerson && <span className={`text-xs font-bold uppercase ${plan.dark ? 'text-zinc-400' : 'text-zinc-400'}`}>/pers</span>}
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <i className="fas fa-check text-[#22C55E] text-xs"></i>
                  <span className={`text-sm font-semibold ${plan.dark ? 'text-zinc-300' : 'text-[#111111]'}`}>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => onSelectPlan(plan)}
              className={`w-full py-4 rounded-xl font-[900] text-xs uppercase tracking-widest shadow-lg transition-all active:scale-95 ${
                plan.dark 
                ? 'bg-[#FF7A00] text-white shadow-orange-900/20' 
                : 'bg-[#1E40AF] text-white shadow-blue-900/20'
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
