import React, { useState, useEffect } from 'react';
import { 
  Megaphone, 
  Briefcase, 
  Coins, 
  ArrowUpRight, 
  Lock,
  Globe,
  Vote,
  Plus,
  Loader2,
  X,
  AlertCircle
} from 'lucide-react';

export function AlphaBoardPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isPosting, setIsPosting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    category: "Job Opportunity",
    type: "job"
  });

  // Fetch Data
  const fetchAlpha = () => {
    fetch('http://localhost:5000/api/alpha')
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => console.error("Failed to fetch alpha:", err));
  };

  useEffect(() => {
    fetchAlpha();
  }, []);

  // Handle Post
  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('http://localhost:5000/api/alpha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (data.success) {
        alert(data.message); // Success Alert
        setIsPosting(false); // Close Modal
        setFormData({ title: "", desc: "", category: "Job Opportunity", type: "job" }); // Reset Form
        fetchAlpha(); // Refresh List
      } else {
        alert(data.message); // Error (e.g., Insufficient XP)
      }
    } catch (error) {
      alert("Failed to connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  // Helper for Icons
  const getIcon = (type: string) => {
    switch(type) {
      case 'job': return { icon: Briefcase, color: "bg-green-100 text-green-700" };
      case 'airdrop': return { icon: Coins, color: "bg-purple-100 text-purple-700" };
      case 'vote': return { icon: Vote, color: "bg-blue-100 text-blue-700" };
      default: return { icon: Globe, color: "bg-orange-100 text-orange-700" };
    }
  };

  return (
    <div className="flex-1 h-full overflow-auto bg-gray-50/50 w-full p-8 pt-20 md:pt-8 relative">
      <div className="mx-auto max-w-4xl">
        
        {/* Header */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-yellow-400 mb-2">
                <Megaphone className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Insider Intel</span>
              </div>
              <h1 className="text-3xl font-bold">The Alpha Board</h1>
              <p className="mt-2 text-gray-300 max-w-lg">
                Curated opportunities, job listings, and market signals.
              </p>
            </div>
            
            {/* Post Button */}
            <button 
                onClick={() => setIsPosting(true)}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-bold text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all shadow-lg"
            >
                <Plus className="h-5 w-5" />
                <span>Share Alpha</span>
                <span className="ml-2 rounded bg-white/20 px-2 py-0.5 text-xs text-gray-200">-50 XP</span>
            </button>
          </div>
        </div>

        {/* Feed */}
        {loading ? (
           <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-blue-600"/></div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => {
              const visuals = getIcon(item.type);
              const Icon = visuals.icon;
              return (
                <div key={item.id} className="group flex flex-col sm:flex-row gap-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-blue-300 hover:shadow-md cursor-pointer">
                  <div className="shrink-0">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${visuals.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{item.category}</span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-gray-900 group-hover:text-[#1954C6]">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end sm:flex-col sm:justify-center">
                     <button className="rounded-full p-2 text-gray-400 hover:bg-blue-50 hover:text-[#1954C6] transition-colors">
                        <ArrowUpRight className="h-6 w-6" />
                     </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* --- POSTING MODAL --- */}
      {isPosting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex items-start justify-between border-b border-gray-100 pb-4 mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Share Opportunity</h2>
                    <button onClick={() => setIsPosting(false)} className="text-gray-400 hover:text-gray-600"><X className="h-6 w-6"/></button>
                </div>

                <div className="mb-6 rounded-lg bg-yellow-50 p-4 flex gap-3 text-sm text-yellow-800 border border-yellow-200">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p>Posting costs <strong>50 XP</strong>. If your alpha is verified by the community, you will earn <strong>100 XP</strong>.</p>
                </div>

                <form onSubmit={handlePost} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input 
                            required
                            placeholder="e.g. Junior Sol Dev @ Metamask"
                            className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 focus:ring-2 focus:ring-[#1954C6]"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select 
                                className="w-full rounded-lg border border-gray-300 p-3 bg-white"
                                value={formData.category}
                                onChange={(e) => setFormData({...formData, category: e.target.value})}
                            >
                                <option>Job Opportunity</option>
                                <option>Airdrop Guide</option>
                                <option>Governance Vote</option>
                                <option>Grant Round</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select 
                                className="w-full rounded-lg border border-gray-300 p-3 bg-white"
                                value={formData.type}
                                onChange={(e) => setFormData({...formData, type: e.target.value})}
                            >
                                <option value="job">Job</option>
                                <option value="airdrop">Airdrop</option>
                                <option value="vote">Vote</option>
                                <option value="event">Event</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea 
                            required
                            rows={3}
                            placeholder="Brief details about the opportunity..."
                            className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 focus:ring-2 focus:ring-[#1954C6]"
                            value={formData.desc}
                            onChange={(e) => setFormData({...formData, desc: e.target.value})}
                        />
                    </div>

                    <div className="flex justify-end pt-2">
                        <button 
                            type="submit"
                            disabled={submitting}
                            className="flex items-center gap-2 rounded-lg bg-[#1954C6] px-6 py-2.5 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {submitting ? <Loader2 className="h-4 w-4 animate-spin"/> : "Post & Stake 50 XP"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}

    </div>
  );
}