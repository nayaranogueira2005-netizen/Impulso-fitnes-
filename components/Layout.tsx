
import React from 'react';
import { Section } from '../types';
import { GYM_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  onOpenNotifications: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, setActiveSection, onOpenNotifications }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-[#F2F2F2] border-x border-zinc-200 shadow-2xl">
      {/* Top Bar - Brand Dark */}
      <header className="px-6 py-4 flex justify-between items-center z-20 bg-[#111111]">
        <div className="flex items-center gap-1">
          <h1 className="text-xl font-[900] tracking-tighter text-white uppercase font-title">
            {GYM_NAME}<span className="text-[#FF7A00]">.</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            className="px-4 py-1.5 bg-[#1E40AF] text-white text-[11px] font-bold rounded-full uppercase tracking-tight shadow-md active:scale-95"
            onClick={() => setActiveSection('pricing')}
          >
            Prueba Gratis
          </button>
          <button 
            onClick={onOpenNotifications}
            className="relative w-9 h-9 flex items-center justify-center rounded-full bg-zinc-800 border border-zinc-700"
          >
            <i className="far fa-bell text-zinc-300"></i>
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF7A00] rounded-full border-2 border-[#111111]"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 bg-[#F2F2F2]">
        {children}
      </main>

      {/* Bottom Navigation - White */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-zinc-100 px-4 py-3 flex justify-between items-center z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <NavButton 
          icon="fas fa-home" 
          label="Inicio" 
          active={activeSection === 'home'} 
          onClick={() => setActiveSection('home')} 
        />
        <NavButton 
          icon="fas fa-shopping-cart" 
          label="Shop" 
          active={activeSection === 'shop'} 
          onClick={() => setActiveSection('shop')} 
        />
        <NavButton 
          icon="fas fa-tags" 
          label="Tarifas" 
          active={activeSection === 'pricing'} 
          onClick={() => setActiveSection('pricing')} 
        />
        <NavButton 
          icon="fas fa-calendar-alt" 
          label="Clases" 
          active={activeSection === 'classes' || activeSection === 'schedule'} 
          onClick={() => setActiveSection('classes')} 
        />
        <NavButton 
          icon="fas fa-bars" 
          label="Más" 
          active={['about', 'location', 'contact', 'coaches'].includes(activeSection)} 
          onClick={() => setActiveSection('about')} 
        />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ icon: string; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 flex-1 ${active ? 'text-[#FF7A00]' : 'text-[#9CA3AF]'}`}
  >
    <i className={`${icon} text-lg`}></i>
    <span className="text-[9px] font-[900] tracking-wide uppercase">{label}</span>
  </button>
);

export default Layout;
