import React, { useState } from 'react';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, History, 
  CreditCard, Copy, Check, ExternalLink, Loader2 
} from 'lucide-react';

export function WalletPage() {
  const [connecting, setConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    // Simulate connection delay
    setTimeout(() => {
      setWalletAddress("0x71C...9A23");
      setConnecting(false);
    }, 1500);
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC] p-8 h-full">
      <div className="mx-auto max-w-4xl">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Wallet</h1>
          <p className="text-gray-500 mt-2">Manage your earnings and on-chain assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* MAIN BALANCE CARD */}
          <div className="md:col-span-2 space-y-6">
             
             {/* THE CARD */}
             <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] p-8 text-white shadow-2xl">
                <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 rounded-full bg-purple-600/30 blur-3xl"></div>
                
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium">
                         <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                         Scroll Sepolia Network
                      </div>
                      <CreditCard className="h-6 w-6 text-white/50" />
                   </div>

                   <div className="mb-8">
                      <p className="text-blue-200 text-sm font-medium mb-1">Total Earnings</p>
                      <h2 className="text-5xl font-bold tracking-tight">2,450 <span className="text-2xl text-blue-300">XP</span></h2>
                      <p className="text-sm text-gray-400 mt-2">≈ $0.00 (Mainnet Launch Pending)</p>
                   </div>

                   <div className="flex gap-4">
                      {!walletAddress ? (
                        <button 
                          onClick={handleConnect}
                          disabled={connecting}
                          className="flex items-center gap-2 bg-white text-[#0F172A] px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all active:scale-95"
                        >
                          {connecting ? <Loader2 className="h-5 w-5 animate-spin"/> : <Wallet className="h-5 w-5" />}
                          {connecting ? "Connecting..." : "Connect Wallet"}
                        </button>
                      ) : (
                        <button 
                          onClick={handleCopy}
                          className="flex items-center gap-3 bg-[#1E293B] border border-white/10 text-white px-6 py-3 rounded-xl font-mono hover:bg-[#334155] transition-all"
                        >
                           {walletAddress}
                           {copied ? <Check className="h-4 w-4 text-green-400"/> : <Copy className="h-4 w-4 text-gray-400"/>}
                        </button>
                      )}
                      
                      <button className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/20 transition-all">
                         <ExternalLink className="h-5 w-5" /> Explorer
                      </button>
                   </div>
                </div>
             </div>

             {/* STATS ROW */}
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-green-50 rounded-lg text-green-600"><ArrowDownLeft className="h-5 w-5"/></div>
                      <span className="text-sm font-medium text-gray-500">Claimed</span>
                   </div>
                   <p className="text-2xl font-bold text-gray-900">0 XP</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-yellow-50 rounded-lg text-yellow-600"><History className="h-5 w-5"/></div>
                      <span className="text-sm font-medium text-gray-500">Pending</span>
                   </div>
                   <p className="text-2xl font-bold text-gray-900">2,450 XP</p>
                </div>
             </div>

          </div>

          {/* HISTORY COLUMN */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[500px]">
             <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">History</h3>
                <button className="text-xs text-blue-600 font-medium hover:underline">View All</button>
             </div>
             
             <div className="flex-1 overflow-auto p-4 space-y-4">
                {/* TRANSACTION ITEMS */}
                {[
                  { title: "Completed Onboarding", date: "Today", amount: "+800 XP", type: "earn" },
                  { title: "Linked GitHub", date: "Today", amount: "+200 XP", type: "earn" },
                  { title: "Linked Discord", date: "Today", amount: "+100 XP", type: "earn" },
                  { title: "Scroll Bounty Reward", date: "Feb 5", amount: "+500 XP", type: "earn" },
                  { title: "Townhall Attendance", date: "Feb 1", amount: "+150 XP", type: "earn" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                           <ArrowUpRight className="h-5 w-5 text-gray-600" />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-gray-900">{tx.title}</p>
                           <p className="text-xs text-gray-500">{tx.date}</p>
                        </div>
                     </div>
                     <span className="text-sm font-bold text-green-600">{tx.amount}</span>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}