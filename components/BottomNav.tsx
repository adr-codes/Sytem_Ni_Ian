import React from 'react';
import { LayoutDashboard, Wifi, ShieldAlert, MonitorSmartphone, Activity } from 'lucide-react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
    { id: 'devices', label: 'Devices', icon: MonitorSmartphone },
    { id: 'security', label: 'Security', icon: ShieldAlert },
    { id: 'tools', label: 'Tools', icon: Activity },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-zinc-800 pb-safe-area-inset-bottom z-50">
      <div className="flex justify-around items-center h-16 pb-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 active:scale-95 transition-transform ${
              currentView === item.id
                ? 'text-white'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <item.icon 
              size={24} 
              strokeWidth={currentView === item.id ? 2.5 : 2} 
              className={currentView === item.id ? "drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" : ""}
            />
            <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;