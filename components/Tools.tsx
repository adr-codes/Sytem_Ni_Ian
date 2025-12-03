import React, { useState, useEffect } from 'react';
import { Activity, Globe, Zap, Play, Terminal } from 'lucide-react';
import { AreaChart, Area, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Tools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'speed' | 'ping' | 'dns'>('speed');
  const [speedData, setSpeedData] = useState<{time: string, speed: number}[]>([]);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [pingLog, setPingLog] = useState<string[]>([]);
  
  useEffect(() => {
    let interval: any;
    if (isTestRunning && activeTab === 'speed') {
      interval = setInterval(() => {
        setSpeedData(prev => {
          const newSpeed = Math.floor(Math.random() * (120 - 80 + 1) + 80); 
          const newData = [...prev, { time: new Date().toLocaleTimeString(), speed: newSpeed }];
          return newData.slice(-20); 
        });
      }, 500);
      
      setTimeout(() => {
        setIsTestRunning(false);
        clearInterval(interval);
      }, 10000);
    }
    return () => clearInterval(interval);
  }, [isTestRunning, activeTab]);

  const startPing = () => {
    setPingLog([]);
    let count = 0;
    const max = 5;
    const interval = setInterval(() => {
      count++;
      const ms = Math.floor(Math.random() * 40) + 10;
      setPingLog(prev => [...prev, `seq=${count} ttl=117 time=${ms} ms`]);
      if (count >= max) {
        clearInterval(interval);
      }
    }, 600);
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex-1 flex flex-col items-center justify-center py-3 rounded-xl border transition-all ${
        activeTab === id 
        ? 'bg-white text-black border-white' 
        : 'bg-zinc-900/30 text-zinc-500 border-zinc-800 hover:bg-zinc-900'
      }`}
    >
      <Icon size={20} className="mb-1.5" />
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <TabButton id="speed" label="Speed" icon={Zap} />
        <TabButton id="ping" label="Ping" icon={Terminal} />
        <TabButton id="dns" label="DNS" icon={Globe} />
      </div>

      <div className="bg-black border border-zinc-800 rounded-2xl p-4 min-h-[350px]">
        {activeTab === 'speed' && (
          <div className="flex flex-col h-full justify-between">
             <div className="flex items-start justify-between mb-8">
                 <div>
                   <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Download</div>
                   <div className="text-4xl font-black text-white tracking-tighter">
                     {speedData.length > 0 ? speedData[speedData.length-1].speed : 0} 
                     <span className="text-base font-medium text-zinc-500 ml-1">Mbps</span>
                   </div>
                 </div>
                 <button 
                   onClick={() => { setSpeedData([]); setIsTestRunning(true); }}
                   disabled={isTestRunning}
                   className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:shadow-none active:scale-90 transition-all"
                 >
                   {isTestRunning ? <Activity className="animate-spin" size={20} /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
                 </button>
             </div>

             <div className="h-[200px] w-full bg-zinc-900/20 rounded-xl overflow-hidden relative">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={speedData}>
                    <defs>
                      <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <YAxis hide domain={[0, 150]} />
                    <Tooltip cursor={{stroke: 'white', strokeWidth: 1}} contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', color: '#fafafa', fontSize: '12px' }} itemStyle={{ color: '#fafafa' }} />
                    <Area type="step" dataKey="speed" stroke="#ffffff" strokeWidth={3} fill="url(#colorSpeed)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        )}

        {activeTab === 'ping' && (
          <div className="space-y-4">
             <div className="flex gap-2">
               <input type="text" defaultValue="8.8.8.8" className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white outline-none focus:border-white transition-all text-sm font-mono" />
               <button onClick={startPing} className="px-6 py-2 bg-white text-black font-bold rounded-lg text-sm">Ping</button>
             </div>
             <div className="bg-zinc-950 rounded-lg p-4 font-mono text-xs text-zinc-400 h-[250px] overflow-y-auto border border-zinc-900">
               <div className="text-zinc-600 mb-2">root@netguard:~# ping 8.8.8.8</div>
               {pingLog.map((log, i) => (
                 <div key={i} className="mb-1 text-emerald-500/80">{log}</div>
               ))}
             </div>
          </div>
        )}

        {activeTab === 'dns' && (
          <div className="flex flex-col items-center justify-center h-[300px] text-zinc-600">
             <Globe size={64} strokeWidth={1} className="mb-6 opacity-20" />
             <p className="font-medium text-zinc-500">DNS Lookup</p>
             <p className="text-xs mt-2 text-zinc-700 text-center px-8">Enter a domain to resolve A, AAAA, MX records.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tools;