import React, { useState } from 'react';
import { supabase } from '../lib/supabase'; 
import { 
  ShieldCheck, 
  Disc, 
  Loader2, 
  School, 
  ArrowRight,
  AlertCircle 
} from 'lucide-react';

export function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<'matric' | 'discord'>('matric');
  const [matricNo, setMatricNo] = useState('');

  // 1. Handle Login (Both Methods lead to Discord for Auth)
  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      // If they used Matric, save it temporarily so we can auto-fill it later
      if (method === 'matric' && matricNo) {
        localStorage.setItem('nexus_matric_temp', matricNo);
      }

      // In a real Web3 app, we still need a cryptographic or OAuth provider 
      // to secure the account. We use Discord as the "Key" for the Matric "Identity".
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'discord',
        options: {
          redirectTo: window.location.origin + '/onboarding',
        },
      });
      
      if (error) throw error;
      
    } catch (error: any) {
      alert(error.message || "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
      <div className="w-full max-w-md p-8">
        
        {/* Logo Section */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1954C6] text-white shadow-xl shadow-blue-200">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Nexus Student ID</h1>
          <p className="mt-2 text-gray-500">The centralized reputation layer for Web3Unilag.</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-white p-8 shadow-xl border border-gray-100">
          
          {/* Method Toggle */}
          <div className="mb-8 grid grid-cols-2 gap-2 rounded-lg bg-gray-50 p-1">
            <button 
              onClick={() => setMethod('matric')}
              className={`flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${method === 'matric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <School className="h-4 w-4" /> Matric No
            </button>
            <button 
              onClick={() => setMethod('discord')}
              className={`flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${method === 'discord' ? 'bg-[#5865F2] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Disc className="h-4 w-4" /> Discord
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {method === 'matric' ? (
              <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                <label className="mb-1 block text-sm font-medium text-gray-700">Unilag Matriculation Number</label>
                <div className="relative">
                    <input 
                    type="text" 
                    placeholder="e.g. 190407025" 
                    value={matricNo}
                    onChange={(e) => setMatricNo(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg font-mono placeholder:text-gray-300 focus:border-[#1954C6] focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                    required
                    />
                </div>
                <p className="mt-2 text-xs text-gray-400">
                   We will link this matric number to your on-chain identity.
                </p>
              </div>
            ) : (
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800 animate-in fade-in slide-in-from-right-4 duration-300 flex gap-3">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>Discord login allows us to import your community roles and calculate your VSS Score instantly.</span>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-bold text-white shadow-lg transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 ${method === 'discord' ? 'bg-[#5865F2] shadow-indigo-500/20 hover:bg-indigo-600' : 'bg-[#1954C6] shadow-blue-600/20 hover:bg-blue-700'}`}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin"/>
              ) : (
                <>
                  {method === 'matric' ? "Verify Identity" : "Continue with Discord"} 
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}