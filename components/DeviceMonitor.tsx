import React from 'react';
import { Smartphone, Laptop, Tv, HelpCircle, AlertCircle, CheckCircle, MoreHorizontal } from 'lucide-react';
import { ConnectedDevice } from '../types';

interface DeviceMonitorProps {
  devices: ConnectedDevice[];
}

const DeviceMonitor: React.FC<DeviceMonitorProps> = ({ devices }) => {
  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'mobile': return <Smartphone size={20} strokeWidth={1.5} />;
      case 'desktop': return <Laptop size={20} strokeWidth={1.5} />;
      case 'iot': return <Tv size={20} strokeWidth={1.5} />;
      default: return <HelpCircle size={20} strokeWidth={1.5} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'safe': return 'text-zinc-400';
      case 'suspicious': return 'text-red-500';
      default: return 'text-zinc-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end pb-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Devices</h2>
          <p className="text-zinc-500 text-sm">Online: {devices.length}</p>
        </div>
        <button className="text-xs font-medium text-white bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800">
          Scan
        </button>
      </div>

      <div className="space-y-3">
        {devices.map((device) => (
          <div key={device.id} className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-4 flex items-center justify-between active:scale-[0.99] transition-transform">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 ${getStatusColor(device.status)}`}>
                {getDeviceIcon(device.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-sm">{device.name}</h3>
                  {device.status === 'suspicious' && (
                    <AlertCircle size={14} className="text-red-500" />
                  )}
                </div>
                <div className="text-xs text-zinc-500 font-mono mt-0.5">{device.ip}</div>
                <div className="text-xs text-zinc-600 mt-0.5">{device.manufacturer}</div>
              </div>
            </div>
            
            <button className="p-2 text-zinc-500 hover:text-white">
              <MoreHorizontal size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeviceMonitor;