import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Search, Filter, Briefcase, Code2, PenTool, 
  Palette, Users, ArrowRight, Clock, Coins, Loader2 
} from 'lucide-react';

export function EarnPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (!error && data) setTasks(data);
    setLoading(false);
  };

  // Filter Logic
  const filteredTasks = filter === 'All' 
    ? tasks 
    : tasks.filter(t => t.category === filter || (filter === 'Development' && t.category === 'Dev'));

  // Helper for Icons
  const getIcon = (cat: string) => {
    if (cat === 'Development') return <Code2 className="h-5 w-5 text-purple-600"/>;
    if (cat === 'Design') return <Palette className="h-5 w-5 text-pink-600"/>;
    if (cat === 'Content') return <PenTool className="h-5 w-5 text-orange-600"/>;
    return <Users className="h-5 w-5 text-blue-600"/>;
  };

  const getBadgeColor = (type: string) => {
    if (type === 'Bounty') return 'bg-purple-50 text-purple-700 border-purple-200';
    if (type === 'Quest') return 'bg-blue-50 text-blue-700 border-blue-200';
    return 'bg-green-50 text-green-700 border-green-200';
  };

  return (
    <div className="h-full overflow-auto p-8">
      <div className="mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Opportunities Board</h1>
          <p className="text-gray-500 mt-2">Find quests, bounties, and jobs to earn XP and build your on-chain resume.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for bounties..." 
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {['All', 'Development', 'Design', 'Content', 'Community'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin h-8 w-8 text-blue-600"/></div>
        ) : (
          <div className="grid gap-4">
            {filteredTasks.map((task) => (
              <div key={task.id} className="group relative flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
                
                {/* Left: Icon & Info */}
                <div className="flex items-start gap-4">
                  <div className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50 ${task.category === 'Development' ? 'group-hover:bg-purple-100' : 'group-hover:bg-blue-100'} transition-colors`}>
                    {getIcon(task.category)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600">{task.title}</h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${getBadgeColor(task.type)}`}>
                        {task.type}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 max-w-xl line-clamp-2">{task.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Briefcase className="h-3 w-3"/> {task.provider}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3"/> Due {task.deadline}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Reward & Action */}
                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                  <div className="flex items-center gap-1 text-lg font-bold text-gray-900">
                    <Coins className="h-5 w-5 text-yellow-500" />
                    {task.reward} XP
                  </div>
                  <button className="flex items-center gap-1 rounded-lg bg-gray-50 px-4 py-2 text-sm font-bold text-gray-900 transition-all hover:bg-gray-900 hover:text-white group-hover:bg-blue-600 group-hover:text-white">
                    View Details <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}