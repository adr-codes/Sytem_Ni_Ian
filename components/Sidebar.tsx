import React from 'react';
import { LayoutDashboard, Wifi, ShieldAlert, MonitorSmartphone, Activity, Menu } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, toggleSidebar }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'wifi', label: 'Wi-Fi Networks', icon: Wifi },
    { id: 'devices', label: 'Device Monitor', icon: MonitorSmartphone },
    { id: 'security', label: 'Security Scan', icon: ShieldAlert },
    { id: 'tools', label: 'Net Tools', icon: Activity },
  ] as const;

  return (
    <div className={`fixed inset-y-0 left-0 z-30 bg-black border-r border-zinc-800 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} flex flex-col`}>
      <div className="h-16 flex items-center justify-between px-4 border-b border-zinc-800">
        {isOpen && <h1 className="text-xl font-bold text-white tracking-tight">NetGuard</h1>}
        <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors">
          <Menu size={20} />
        </button>
      </div>

      <nav className="flex-1 py-6 space-y-1 px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 p-2.5 rounded-md transition-all text-sm font-medium ${
              currentView === item.id
                ? 'bg-zinc-100 text-black shadow-sm'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <item.icon size={20} className={currentView === item.id ? "text-black" : "text-zinc-400"} />
            {isOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        {isOpen ? (
          <div className="bg-zinc-900/50 p-3 rounded-md border border-zinc-800">
            <p className="text-xs text-zinc-500 mb-1 font-medium uppercase tracking-wider">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-zinc-300">Protected</span>
            </div>
          </div>
        ) : (
           <div className="flex justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
           </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;