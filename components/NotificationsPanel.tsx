
import React from 'react';
import { NOTIFICATIONS } from '../constants';

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="absolute top-0 right-0 bottom-0 w-[85%] bg-zinc-900 shadow-2xl animate-in slide-in-from-right duration-500 p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-black text-white">NOTIFICACIONES</h2>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="space-y-4">
          {NOTIFICATIONS.map(notif => (
            <div key={notif.id} className="bg-zinc-800/50 p-4 rounded-2xl border-l-4 border-green-500">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-white text-sm">{notif.title}</h4>
                <span className="text-[10px] text-zinc-500">{notif.date}</span>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">{notif.message}</p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-10 left-6 right-6">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-zinc-800 text-zinc-400 rounded-xl text-sm font-bold border border-zinc-700"
          >
            Marcar todas como leídas
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPanel;
