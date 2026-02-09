import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Zap, Calendar, Users, Sparkles, FileText, 
  Twitter, Loader2, Save, X 
} from 'lucide-react';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState('tasks');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // --- DATA FETCHING ---
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { data: profiles } = await supabase.from('profiles').select('role, xp');
    const { data: tasks } = await supabase.from('tasks').select('*');

    if (profiles && tasks) {
      const total = profiles.length;
      const roles = profiles.reduce((acc: any, curr: any) => {
        acc[curr.role] = (acc[curr.role] || 0) + 1;
        return acc;
      }, {});

      setStats({
        totalUsers: total,
        activeTasks: tasks.filter(t => t.status === 'open').length,
        totalXP: profiles.reduce((acc, curr) => acc + curr.xp, 0),
        demographics: [
            { label: 'Developer', count: roles['Developer'] || 0, color: 'bg-purple-500' },
            { label: 'Designer', count: roles['Designer'] || 0, color: 'bg-pink-500' },
            { label: 'Writer', count: roles['Writer'] || 0, color: 'bg-orange-500' },
            { label: 'Community', count: roles['Community'] || 0, color: 'bg-blue-500' },
        ]
      });
    }
    setLoading(false);
  };

  // --- "LOCAL AI" LOGIC (Simulation Engine) ---
  const [inputMode, setInputMode] = useState<'text' | 'read_ai' | 'luma' | 'x'>('text');
  const [rawInput, setRawInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedTask, setGeneratedTask] = useState<any>(null);

  const handleGenerate = () => {
    if (!rawInput) return;
    setIsProcessing(true);

    // SIMULATE AI ANALYSIS (1.5s delay for effect)
    setTimeout(() => {
      const text = rawInput.toLowerCase();
      
      // 1. Detect Category
      let cat = 'Community';
      if (text.includes('design') || text.includes('logo') || text.includes('video') || text.includes('poster')) cat = 'Design';
      else if (text.includes('code') || text.includes('contract') || text.includes('bug') || text.includes('frontend') || text.includes('rust')) cat = 'Development';
      else if (text.includes('write') || text.includes('article') || text.includes('thread') || text.includes('documentation')) cat = 'Content';

      // 2. Detect Type
      let type = 'Quest';
      if (text.includes('bounty') || text.includes('urgent') || text.includes('paid')) type = 'Bounty';
      else if (text.includes('event') || text.includes('workshop') || text.includes('townhall')) type = 'Event';

      // 3. Estimate XP (Smart Heuristic)
      let xp = 300;
      if (type === 'Bounty') xp = 800;
      if (type === 'Event') xp = 150;
      if (text.includes('high priority')) xp += 200;

      // 4. Generate Smart Title
      // It takes the first meaningful sentence or uses a generic one
      let title = "New Community Task";
      const sentences = rawInput.split(/[.!?\n]/).filter(s => s.length > 10);
      if (sentences.length > 0) {
        title = sentences[0].substring(0, 50) + (sentences[0].length > 50 ? '...' : '');
      }

      setGeneratedTask({
        title: title,
        description: rawInput, // Use the input as the description
        category: cat,
        type: type,
        reward: xp,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +7 days
        provider: 'Web3 Unilag'
      });
      
      setIsProcessing(false);
    }, 1500);
  };

  const publishTask = async () => {
    if (!generatedTask) return;
    const { error } = await supabase.from('tasks').insert([{
        ...generatedTask,
        status: 'open'
    }]);

    if (!error) {
        alert("Task Published Successfully!");
        setGeneratedTask(null);
        setRawInput("");
        fetchStats(); // Refresh stats
    } else {
        alert("Error publishing task");
    }
  };

  if (loading) return <div className="flex h-full items-center justify-center"><Loader2 className="animate-spin text-blue-600"/></div>;

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC] p-8 h-full">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-8">
            <div>
               <h1 className="text-3xl font-bold text-gray-900">Admin Console</h1>
               <p className="text-gray-500 mt-1">Community Health & Operations</p>
            </div>
            <div className="flex gap-2">
                <button onClick={() => setActiveTab('overview')} className={`px-4 py-2 rounded-lg font-bold text-sm ${activeTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}>Overview</button>
                <button onClick={() => setActiveTab('tasks')} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm ${activeTab === 'tasks' ? 'bg-[#1954C6] text-white shadow-md' : 'text-gray-500'}`}><Sparkles className="h-4 w-4" /> Ops Agent</button>
            </div>
        </div>

        {activeTab === 'overview' && stats && (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"><p className="text-xs font-bold text-gray-400 uppercase">Total Students</p><p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalUsers}</p></div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"><p className="text-xs font-bold text-gray-400 uppercase">Active Bounties</p><p className="text-3xl font-bold text-blue-600 mt-2">{stats.activeTasks}</p></div>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"><h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><Users className="h-5 w-5 text-gray-400" /> Community Composition</h3><div className="space-y-6">{stats.demographics.map((demo: any) => (<div key={demo.label}><div className="flex justify-between text-sm mb-2"><span className="font-medium text-gray-700">{demo.label}</span><span className="font-bold text-gray-900">{demo.count}</span></div><div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden"><div className={`h-full ${demo.color}`} style={{ width: `${Math.round((demo.count / stats.totalUsers) * 100) || 0}%` }}></div></div></div>))}</div></div>
            </div>
        )}

        {activeTab === 'tasks' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-fit">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><Zap className="h-5 w-5 text-yellow-500" /> Auto-Task Generator</h3>
                    <div className="relative">
                        <textarea value={rawInput} onChange={(e) => setRawInput(e.target.value)} placeholder="Paste raw text here... (e.g. 'We need a designer for a hackathon poster')" className="w-full h-48 p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono"></textarea>
                    </div>
                    <button onClick={handleGenerate} disabled={!rawInput || isProcessing} className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all disabled:opacity-50">
                        {isProcessing ? <><Loader2 className="animate-spin h-5 w-5" /> Analyzing Context...</> : <><Sparkles className="h-5 w-5 text-yellow-400" /> Generate Task</>}
                    </button>
                </div>
                <div className="space-y-6">
                    {generatedTask ? (
                        <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-md">
                            <h3 className="font-bold text-gray-900 mb-4">Task Preview</h3>
                            <div className="space-y-4">
                                <input value={generatedTask.title} onChange={(e) => setGeneratedTask({...generatedTask, title: e.target.value})} className="w-full font-bold text-lg border-b border-gray-200 pb-2" />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-50 p-3 rounded-lg"><p className="text-xs text-gray-400 uppercase">Category</p><p className="font-bold text-gray-900">{generatedTask.category}</p></div>
                                    <div className="bg-gray-50 p-3 rounded-lg"><p className="text-xs text-gray-400 uppercase">Reward</p><p className="font-bold text-gray-900">{generatedTask.reward}</p></div>
                                </div>
                                <textarea value={generatedTask.description} onChange={(e) => setGeneratedTask({...generatedTask, description: e.target.value})} className="w-full bg-gray-50 p-3 rounded-lg text-sm h-24" />
                                <button onClick={publishTask} className="w-full flex items-center justify-center gap-2 bg-[#1954C6] text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"><Save className="h-4 w-4" /> Publish</button>
                            </div>
                        </div>
                    ) : <div className="p-12 text-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed">AI Output Waiting...</div>}
                </div>
            </div>
        )}
      </div>
    </div>
  );
}