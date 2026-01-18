'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [externalId, setExternalId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            const endpoint = mode === 'login' ? '/api/users/login' : '/api/users/register';
            const body = mode === 'login'
                ? { email, password }
                : { email, password, externalId: externalId || `OP-${Math.floor(Math.random() * 1000)}` };

            const response = await fetch(`${apiUrl}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || data.error || 'Operation failed');
            }

            if (mode === 'login') {
                localStorage.setItem('accessToken', data.accessToken);
                localStorage.setItem('user', JSON.stringify(data.user));
                router.push('/');
            } else {
                setSuccess('Access requested successfully. You can now login.');
                setMode('login');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c] p-4 font-sans">
            <div className="glass-card w-full max-w-md p-8 space-y-8 border border-white/10 shadow-2xl relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-[100px] rounded-full" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 blur-[100px] rounded-full" />

                <div className="text-center relative z-10">
                    <h1 className="text-3xl font-black gradient-text tracking-tighter uppercase">
                        {mode === 'login' ? 'Authenticate' : 'Request Access'}
                    </h1>
                    <p className="text-gray-500 text-[10px] mt-2 uppercase tracking-[0.3em] font-bold">
                        Enterprise Fraud Intelligence Network
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    {mode === 'register' && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Operator ID (Optional)</label>
                            <input
                                type="text"
                                value={externalId}
                                onChange={(e) => setExternalId(e.target.value)}
                                className="w-full bg-black/40 border border-white/5 rounded-lg p-3 text-sm text-gray-200 outline-none focus:border-primary/50 transition-all font-mono"
                                placeholder="e.g. OP-501"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Operator Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-lg p-3 text-sm text-gray-200 outline-none focus:border-primary/50 transition-all font-mono"
                            placeholder="operator@fraud.ai"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Access Key</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-lg p-3 text-sm text-gray-200 outline-none focus:border-primary/50 transition-all font-mono"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg animate-in shake duration-300">
                            <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight text-center">{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg animate-in zoom-in duration-300">
                            <p className="text-[10px] text-green-500 font-bold uppercase tracking-tight text-center">{success}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-primary hover:bg-blue-600 rounded-lg text-white font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed text-xs"
                    >
                        {loading ? 'Processing...' : mode === 'login' ? 'Initiate Session' : 'Create Credentials'}
                    </button>
                </form>

                <div className="text-center pt-2 relative z-10 border-t border-white/5">
                    <button
                        type="button"
                        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                        className="text-[10px] text-gray-600 hover:text-primary font-bold uppercase tracking-widest transition-colors"
                    >
                        {mode === 'login' ? 'Request System Access' : 'Return to Authentication'}
                    </button>
                </div>
            </div>
        </div>
    );
}
