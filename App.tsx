import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import WifiScanner from './components/WifiScanner';
import DeviceMonitor from './components/DeviceMonitor';
import SecurityDashboard from './components/SecurityDashboard';
import Tools from './components/Tools';
import { WifiNetwork, ViewState, SecurityType, ConnectedDevice } from './types';
import { LayoutDashboard, Shield, Wifi, Activity, Menu, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [currentNetwork, setCurrentNetwork] = useState<WifiNetwork | null>({
    ssid: 'Home_Fiber_5G',
    bssid: '00:11:22:33:44:55',
    signalStrength: 92,
    security: SecurityType.WPA3,
    channel: 36,
    frequency: '5GHz'
  });

  const [connectedDevices] = useState<ConnectedDevice[]>([
    { id: '1', ip: '192.168.1.2', mac: 'AA:BB:CC:DD:EE:01', name: 'John\'s iPhone', manufacturer: 'Apple Inc.', type: 'mobile', status: 'safe' },
    { id: '2', ip: '192.168.1.3', mac: 'AA:BB:CC:DD:EE:02', name: 'MacBook Pro', manufacturer: 'Apple Inc.', type: 'desktop', status: 'safe' },
    { id: '3', ip: '192.168.1.10', mac: '11:22:33:44:55:66', name: 'Unknown Device', manufacturer: 'Espressif Inc.', type: 'iot', status: 'suspicious' },
    { id: '4', ip: '192.168.1.15', mac: '55:44:33:22:11:00', name: 'Smart TV', manufacturer: 'Samsung', type: 'iot', status: 'safe' },
  ]);

  const handleConnect = (network: WifiNetwork) => {
    setTimeout(() => {
        setCurrentNetwork(network);
    }, 1000);
  };

  const handleDisconnect = () => {
    setCurrentNetwork(null);
  };

  const DashboardHome = () => (
    <div className="space-y-6 pb-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-900 rounded-lg text-white"><Wifi size={18} /></div>
              <span className="text-[10px] text-black font-bold bg-white px-1.5 py-0.5 rounded-sm">ON</span>
           </div>
           <div>
             <div className="text-lg font-bold text-white truncate">{currentNetwork?.ssid || 'No Wi-Fi'}</div>
             <div className="text-xs text-zinc-500">Current Network</div>
           </div>
        </div>

        <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-900 rounded-lg text-white"><Shield size={18} /></div>
           </div>
           <div>
             <div className="text-lg font-bold text-white">{currentNetwork?.security || '-'}</div>
             <div className="text-xs text-zinc-500">Security</div>
           </div>
        </div>

        <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-900 rounded-lg text-white"><LayoutDashboard size={18} /></div>
           </div>
           <div>
             <div className="text-lg font-bold text-white">{connectedDevices.length}</div>
             <div className="text-xs text-zinc-500">Devices</div>
           </div>
        </div>

        <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-900 rounded-lg text-white"><Activity size={18} /></div>
           </div>
           <div>
             <div className="text-lg font-bold text-white">12ms</div>
             <div className="text-xs text-zinc-500">Ping</div>
           </div>
        </div>
      </div>

      <div className="bg-black border border-zinc-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-white">Traffic Activity</h3>
            <span className="text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded">Live</span>
          </div>
          <div className="h-32 flex items-end justify-between gap-1">
              {[...Array(15)].map((_, i) => (
                <div key={i} className="w-full bg-zinc-800 rounded-t-sm" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
              ))}
          </div>
      </div>
      
      <div className="bg-black border border-zinc-800 rounded-xl p-5">
           <h3 className="font-semibold text-white mb-4">Recent Alerts</h3>
           <div className="space-y-3">
              <div className="flex gap-3 items-start p-3 bg-zinc-900/30 border border-zinc-800/50 rounded-lg">
                 <div className="min-w-2 h-2 mt-1.5 rounded-full bg-red-500"></div>
                 <div>
                    <div className="text-sm font-medium text-zinc-200">Port Scan Detected</div>
                    <div className="text-xs text-zinc-500">From IP 192.168.1.10</div>
                 </div>
              </div>
              <div className="flex gap-3 items-start p-3 bg-zinc-900/30 border border-zinc-800/50 rounded-lg">
                 <div className="min-w-2 h-2 mt-1.5 rounded-full bg-zinc-500"></div>
                 <div>
                    <div className="text-sm font-medium text-zinc-200">New Device Connected</div>
                    <div className="text-xs text-zinc-500">Smart TV (Samsung)</div>
                 </div>
              </div>
           </div>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-zinc-50 selection:bg-white selection:text-black flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-zinc-800 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-black" strokeWidth={2.5} />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white">NetGuard</h1>
        </div>
        <button className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 transition-colors">
          <Bell size={20} />
        </button>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {currentView === 'dashboard' && <DashboardHome />}
          {currentView === 'wifi' && <WifiScanner currentNetwork={currentNetwork} onConnect={handleConnect} onDisconnect={handleDisconnect} />}
          {currentView === 'devices' && <DeviceMonitor devices={connectedDevices} />}
          {currentView === 'security' && <SecurityDashboard currentNetwork={currentNetwork} devices={connectedDevices} />}
          {currentView === 'tools' && <Tools />}
        </div>
      </main>

      <BottomNav currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;