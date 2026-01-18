'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [riskScore, setRiskScore] = useState(72);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'Suspicious Ring', detail: 'ID: #F-9281 | Similarity: 94%', time: '2m ago' },
    { id: 2, type: 'Mule Account', detail: 'High velocity pass-through', time: '5m ago' },
    { id: 3, type: 'Device Reuse', detail: '10 accounts on same ID', time: '12m ago' },
  ]);
  const [systemStatus, setSystemStatus] = useState('Healthy');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<any>({
    bandwidth: "0 GB/s",
    clusters: 0,
    precision: "0%",
    uptime: "0%"
  });

  const apiFetch = async (endpoint: string, options: any = {}) => {
    const token = localStorage.getItem('accessToken');
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    return fetch(`${apiUrl}${endpoint}`, {
      ...options,
      headers: {
        ...options.headers,
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
  };

  const fetchStats = async () => {
    try {
      const res = await apiFetch('/api/stats/overview');
      if (res.ok) setStats(await res.json());
    } catch (e) {
      console.error("Stats check failed");
    }
  };

  // Simulate real-time updates and check auth
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchStats();
    const interval = setInterval(() => {
      setRiskScore(prev => Math.min(Math.max(prev + (Math.random() * 10 - 5), 0), 100));
      fetchStats();
    }, 10000);
    return () => clearInterval(interval);
  }, [router]);

  const addAlert = async () => {
    const newAlert = {
      id: Date.now(),
      type: 'Ingestion Traced',
      detail: 'Simulated event broadcasted to network',
      time: 'Just now'
    };

    // Simulate real backend ingestion
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const senderId = 'user-' + Math.floor(Math.random() * 1000);
      const receiverId = 'user-' + Math.floor(Math.random() * 1000);

      await fetch(`${apiUrl}/api/events/collect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'TRANSACTION',
          userId: senderId,
          timestamp: new Date().toISOString(),
          device: {
            deviceId: 'DEV-' + Math.floor(Math.random() * 1000000),
            userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Server',
            screenResolution: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '1920x1080',
            language: typeof navigator !== 'undefined' ? navigator.language : 'en-US',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
          },
          network: {
            ip: '192.168.1.' + Math.floor(Math.random() * 255),
            geo: { city: 'New York', country: 'USA', lat: 40.71, lon: -74.00 }
          },
          behavior: {
            typingSpeed: 60 + Math.random() * 20,
            clickCount: 5 + Math.floor(Math.random() * 5)
          },
          payload: {
            amount: Math.floor(Math.random() * 5000),
            currency: 'USD',
            senderId,
            receiverId
          }
        })
      });
      setAlerts([newAlert, ...alerts.slice(0, 4)]);
    } catch (err) {
      console.error('Failed to simulate live event');
    }
  };

  const isolateNode = async (userId: string) => {
    try {
      const res = await apiFetch('/api/admin/isolate', {
        method: 'POST',
        body: JSON.stringify({ userId, reason: 'Manual intervention' })
      });
      if (res.ok) {
        setSystemStatus('Active Defense');
        const data = await res.json();
        alert(data.message);
      }
    } catch (e) {
      console.error("Isolation failed");
    }
  };

  const auditEvent = async (id: any) => {
    try {
      const res = await apiFetch(`/api/admin/audit/${id}`);
      if (res.ok) {
        const data = await res.json();
        alert(`Audit Log [${id}]:\nFactors: ${data.factors.join(', ')}`);
      }
    } catch (e) {
      console.error("Audit failed");
    }
  };

  const clearAlerts = async () => {
    try {
      const res = await apiFetch('/api/admin/clear-alerts', { method: 'POST' });
      if (res.ok) {
        setAlerts([]);
        setSystemStatus('Stable');
      }
    } catch (e) {
      console.error("Clear alerts failed");
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex justify-between items-center py-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text tracking-tight">FraudIntell AI</h1>
          <p className="text-gray-400 text-sm font-medium">Enterprise Intelligence Network</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-card px-4 py-2 text-sm flex items-center gap-2 border-green-500/20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 font-mono uppercase tracking-widest text-[10px]">Real-time Monitor: {systemStatus}</span>
          </div>
          <button
            onClick={logout}
            className="bg-white/5 hover:bg-white/10 text-gray-400 px-4 py-2 rounded-lg transition-all font-bold text-[10px] uppercase tracking-widest border border-white/5"
          >
            Terminate Session
          </button>
          <button
            onClick={addAlert}
            className="bg-primary hover:scale-105 active:scale-95 text-white px-6 py-2 rounded-lg transition-all font-semibold shadow-lg shadow-primary/20"
          >
            Simulate Event
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex gap-6 border-b border-white/5 pb-4">
        {['dashboard', 'network', 'analytics', 'audit'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`capitalize text-sm font-medium transition-colors ${activeTab === tab ? 'text-primary border-b border-primary' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Risk Score Widget */}
        <div className="glass-card p-6 flex flex-col justify-between group hover:border-primary/50 transition-all hover:bg-white/[0.04]">
          <div className="flex justify-between items-start">
            <h3 className="text-gray-400 font-semibold text-xs uppercase tracking-wider">Risk Index</h3>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${riskScore > 70 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
              {riskScore > 70 ? 'CRITICAL' : 'STABLE'}
            </span>
          </div>
          <div className="mt-8 text-center relative">
            <div className="relative inline-block">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-800/50" />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * (riskScore / 100))}
                  fill="transparent"
                  strokeLinecap="round"
                  className={`transition-all duration-1000 ${riskScore > 70 ? 'text-danger' : riskScore > 40 ? 'text-warning' : 'text-accent'}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-4xl font-black font-mono">{Math.round(riskScore)}</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Prob. Index</span>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-between text-[10px] text-gray-500 font-mono">
            <span>0.0 SAFE</span>
            <span>1.0 HOSTILE</span>
          </div>
        </div>

        {/* Network Propagation */}
        <div className="glass-card p-6 md:col-span-2 overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-gray-400 font-semibold text-xs uppercase tracking-wider">Behavioral DNA Flow</h3>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-primary" /> ENCODING</span>
              <span className="flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-accent" /> PROPAGATING</span>
            </div>
          </div>
          <div className="h-48 flex items-end gap-1.5 px-2">
            {[40, 60, 35, 90, 45, 70, 50, 80, 60, 95, 40, 65, 30, 55, 85, 45, 60, 75, 50, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-primary/10 via-primary/40 to-primary rounded-t-[2px] transition-all hover:scale-110 cursor-pointer"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px] text-gray-600 font-mono">
            <span>T-MINUS 24H</span>
            <span>REAL-TIME STREAM</span>
          </div>
        </div>

        {/* Main View Area */}
        <div className="glass-card p-6 md:col-span-2 min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-gray-400 font-semibold text-xs uppercase tracking-wider">
              {activeTab === 'network' ? 'Graph Intelligence: Identified Clusters' : 'Core Activity Matrix'}
            </h3>
            <button className="text-[10px] text-primary hover:underline font-mono uppercase">Export Layer</button>
          </div>

          <div className="flex-1 rounded-xl bg-black/40 border border-white/5 relative overflow-hidden group">
            {activeTab === 'network' ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />
                {/* Mock Graph Visualization */}
                <div className="relative w-full h-full">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                      style={{ top: `${Math.random() * 80}%`, left: `${Math.random() * 80}%` }}
                    >
                      <div className="absolute top-4 left-0 text-[8px] text-gray-500 font-mono whitespace-nowrap">NODE_{Math.random().toString(36).substr(2, 5)}</div>
                    </div>
                  ))}
                </div>
                <p className="absolute bottom-4 left-4 text-xs text-gray-500 font-mono">NEO4J_SERVICE: ACTIVE_SCANNING</p>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-1 h-8 rounded-full ${i % 2 === 0 ? 'bg-accent' : 'bg-warning'}`} />
                      <div>
                        <p className="text-sm font-bold text-gray-200 uppercase tracking-tight">SIG_EVENT_0x{882 + i}</p>
                        <p className="text-[10px] text-gray-500 font-mono">PEER_CONNECTIVITY_ESTABLISHED :: NODE_{100 + i}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-gray-300">{(Math.random() * 10).toFixed(2)}ms</p>
                      <p className="text-[10px] text-gray-600 font-mono">LATENCY</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Alerts Feed */}
        <div className="glass-card p-6 flex flex-col h-full">
          <h3 className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-6">Threat Intelligence</h3>
          <div className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
            {alerts.map((alert) => (
              <div key={alert.id} className="group relative pl-4 border-l border-white/10 hover:border-red-500 transition-colors">
                <div className={`absolute left-[-1px] top-0 bottom-0 w-[2px] transition-all ${alert.type.includes('Fraud') ? 'bg-red-500 scale-y-100' : 'bg-red-500 scale-y-50'}`} />
                <div className="flex justify-between items-start">
                  <p className="text-xs font-black text-gray-300 uppercase tracking-tighter group-hover:text-red-400 transition-colors uppercase">{alert.type}</p>
                  <span className="text-[9px] text-gray-600 font-mono">{alert.time}</span>
                </div>
                <p className="text-[10px] text-gray-500 mt-1 leading-relaxed font-medium">{alert.detail}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => auditEvent(alert.id)}
                    className="text-[8px] font-bold text-gray-600 hover:text-white uppercase tracking-widest border border-white/5 px-2 py-0.5 rounded bg-white/[0.02]"
                  >
                    Audit
                  </button>
                  <button
                    onClick={() => isolateNode('user-' + alert.id)}
                    className="text-[8px] font-bold text-red-500/80 hover:text-red-400 uppercase tracking-widest border border-red-500/10 px-2 py-0.5 rounded bg-red-500/5"
                  >
                    Isolate
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={clearAlerts}
            className="mt-8 w-full py-3 border border-dashed border-white/10 rounded-lg text-[10px] font-bold text-gray-600 hover:text-gray-400 hover:border-white/20 transition-all uppercase tracking-[0.2em]"
          >
            Clear All Context
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12 border-t border-white/5">
        <div>
          <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] mb-2">Ingestion Bandwidth</p>
          <p className="text-3xl font-black font-mono tracking-tighter text-gray-200">{stats.bandwidth.split(' ')[0]}<span className="text-sm text-gray-600">{stats.bandwidth.split(' ')[1]}</span></p>
          <div className="w-full h-1 bg-gray-900 mt-2 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-primary animate-pulse" />
          </div>
        </div>
        <div>
          <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] mb-2">Detected Clusters</p>
          <p className="text-3xl font-black font-mono tracking-tighter text-red-500/90">{stats.clusters.toLocaleString()}</p>
          <p className="text-[9px] text-gray-500 font-bold mt-1 uppercase tracking-widest">+12% LAST HOUR</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] mb-2">ML Precision</p>
          <p className="text-3xl font-black font-mono tracking-tighter text-accent">{stats.precision.replace('%', '')}<span className="text-sm text-gray-600">%</span></p>
          <p className="text-[9px] text-gray-500 font-bold mt-1 uppercase tracking-widest">v4.2 PROD_CORE</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] mb-2">Uptime Reliability</p>
          <p className="text-3xl font-black font-mono tracking-tighter text-gray-200">{stats.uptime.replace('%', '')}<span className="text-sm text-gray-600">%</span></p>
          <div className="flex gap-0.5 mt-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => <div key={i} className="flex-1 h-3 bg-accent/80 rounded-[1px]" />)}
          </div>
        </div>
      </footer>
    </main>
  );
}
