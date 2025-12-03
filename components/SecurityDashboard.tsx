import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, ScanEye, Search, Activity, ChevronRight } from 'lucide-react';
import { WifiNetwork, ConnectedDevice, SecurityType } from '../types';
import { analyzeNetworkSecurity } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface SecurityDashboardProps {
  currentNetwork: WifiNetwork | null;
  devices: ConnectedDevice[];
}

const SecurityDashboard: React.FC<SecurityDashboardProps> = ({ currentNetwork, devices }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const runAnalysis = async () => {
    setAnalyzing(true);
    const result = await analyzeNetworkSecurity(currentNetwork, devices);
    setReport(result);
    setAnalyzing(false);
  };

  const getRiskLevel = () => {
    if (!currentNetwork) return 'none';
    if (currentNetwork.security === SecurityType.OPEN || currentNetwork.security === SecurityType.WEP) return 'high';
    if (devices.some(d => d.status === 'suspicious')) return 'medium';
    return 'low';
  };

  const risk = getRiskLevel();

  return (
    <div className="space-y-6 pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white tracking-tight">Security</h2>
      </div>

      {/* Main Status Card */}
      <div className={`p-6 rounded-2xl border ${
         risk === 'high' ? 'bg-red-950/20 border-red-900/50' : 
         risk === 'medium' ? 'bg-amber-950/20 border-amber-900/50' : 
         'bg-zinc-900/30 border-zinc-800'
      }`}>
        <div className="flex flex-col items-center text-center gap-3">
          {risk === 'high' ? <ShieldAlert className="text-red-500" size={48} /> : 
           risk === 'medium' ? <AlertTriangle className="text-amber-500" size={48} /> : 
           <ShieldCheck className="text-emerald-500" size={48} />}
          
          <div>
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Threat Level</div>
            <div className="text-3xl font-bold text-white capitalize mb-2">{risk === 'none' ? 'No Net' : risk}</div>
            <p className="text-sm text-zinc-400 leading-snug max-w-[200px] mx-auto">
              {risk === 'high' ? 'Weak encryption detected.' : 
               risk === 'medium' ? 'Suspicious activity found.' : 
               'System is secured.'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button 
          onClick={runAnalysis}
          disabled={analyzing || !currentNetwork}
          className="w-full group bg-white active:bg-zinc-200 p-4 rounded-xl flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-black text-white rounded-lg">
              {analyzing ? <Activity className="animate-spin" size={20} /> : <ScanEye size={20} />}
            </div>
            <div className="text-left">
              <div className="font-bold text-black text-sm">AI Vulnerability Scan</div>
              <div className="text-xs text-zinc-500">Deep packet inspection</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-zinc-400 group-hover:text-black transition-colors" />
        </button>

        <div className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-zinc-950 text-zinc-400 rounded-lg"><Search size={20} /></div>
             <div className="text-left">
               <div className="font-semibold text-white text-sm">MITM Detection</div>
               <div className="text-xs text-emerald-500">Active Monitoring</div>
             </div>
           </div>
        </div>
      </div>

      {report && (
        <div className="bg-zinc-900/20 border border-zinc-800 rounded-xl p-5 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-sm font-bold text-zinc-100 mb-3 uppercase tracking-wider">Analysis Report</h3>
            <div className="prose prose-invert prose-zinc prose-sm max-w-none text-zinc-300">
                <ReactMarkdown>{report}</ReactMarkdown>
            </div>
        </div>
      )}
    </div>
  );
};

export default SecurityDashboard;