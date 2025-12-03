import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Signal, Loader2, Wifi } from 'lucide-react';
import { WifiNetwork, SecurityType } from '../types';

interface WifiScannerProps {
  currentNetwork: WifiNetwork | null;
  onConnect: (network: WifiNetwork) => void;
  onDisconnect: () => void;
}

const WifiScanner: React.FC<WifiScannerProps> = ({ currentNetwork, onConnect, onDisconnect }) => {
  const [networks, setNetworks] = useState<WifiNetwork[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const scanNetworks = () => {
    setIsScanning(true);
    setTimeout(() => {
      const mockNetworks: WifiNetwork[] = [
        { ssid: 'Home_Fiber_5G', bssid: '00:11:22:33:44:55', signalStrength: 95, security: SecurityType.WPA3, channel: 36, frequency: '5GHz' },
        { ssid: 'Cafe_Guest', bssid: 'AA:BB:CC:DD:EE:FF', signalStrength: 80, security: SecurityType.OPEN, channel: 6, frequency: '2.4GHz' },
        { ssid: 'Neighbour_WiFi', bssid: '11:22:33:44:55:66', signalStrength: 45, security: SecurityType.WPA2, channel: 11, frequency: '2.4GHz' },
        { ssid: 'Netgear_Ext', bssid: '22:33:44:55:66:77', signalStrength: 30, security: SecurityType.WEP, channel: 1, frequency: '2.4GHz' },
        { ssid: 'Office_Secure', bssid: '33:44:55:66:77:88', signalStrength: 90, security: SecurityType.WPA2, channel: 48, frequency: '5GHz' },
      ];
      setNetworks(mockNetworks);
      setIsScanning(false);
    }, 1500);
  };

  useEffect(() => {
    scanNetworks();
  }, []);

  const getSecurityIcon = (type: SecurityType) => {
    if (type === SecurityType.OPEN) return <Unlock className="text-zinc-500" size={14} />;
    if (type === SecurityType.WEP) return <Lock className="text-red-500" size={14} />;
    return <Lock className="text-zinc-400" size={14} />;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2">
        <h2 className="text-xl font-bold text-white tracking-tight">Wi-Fi Networks</h2>
        <button
          onClick={scanNetworks}
          disabled={isScanning}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black disabled:opacity-50 shadow-sm active:scale-95 transition-transform"
        >
          {isScanning ? <Loader2 className="animate-spin" size={18} /> : <Wifi size={18} />}
        </button>
      </div>

      <div className="space-y-3">
        {networks.map((net, idx) => {
          const isConnected = currentNetwork?.bssid === net.bssid;
          return (
            <div 
              key={idx} 
              onClick={() => !isConnected && onConnect(net)}
              className={`relative overflow-hidden rounded-xl border p-4 transition-all active:scale-[0.99] ${
                isConnected 
                  ? 'bg-zinc-100 border-zinc-100' 
                  : 'bg-zinc-900/30 border-zinc-800 hover:bg-zinc-900/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-lg ${isConnected ? 'bg-black text-white' : 'bg-zinc-950 text-zinc-500'}`}>
                    <Signal size={20} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-base ${isConnected ? 'text-black' : 'text-zinc-200'}`}>
                      {net.ssid}
                    </h3>
                    <div className={`flex items-center gap-2 text-xs mt-0.5 ${isConnected ? 'text-zinc-600' : 'text-zinc-500'}`}>
                      <span className="flex items-center gap-1">
                         {getSecurityIcon(net.security)} {net.security}
                      </span>
                      <span>•</span>
                      <span>{net.frequency}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                   {isConnected ? (
                     <button 
                       onClick={(e) => { e.stopPropagation(); onDisconnect(); }}
                       className="px-3 py-1.5 bg-black text-white text-xs font-bold rounded-full"
                     >
                       Disconnect
                     </button>
                   ) : (
                     <span className="text-xs font-mono font-medium text-zinc-600">{net.signalStrength}%</span>
                   )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WifiScanner;