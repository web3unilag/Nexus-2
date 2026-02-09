import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Code2, 
  PenTool, 
  Calendar, 
  ArrowUpRight, 
  Search,
  Filter,
  Loader2,
  X,
  Link as LinkIcon,
  CheckCircle2
} from 'lucide-react';

export function TasksPage() {
  const [activeTab, setActiveTab] = useState<'available' | 'completed'>('available');
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [proofLink, setProofLink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Data
  const fetchTasks = () => {
    fetch('http://localhost:5000/api/tasks')
      .then(res => res.json())
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => console.error("Failed to fetch tasks:", err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proofLink) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('http://localhost:5000/api/tasks/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: selectedTask.id, proof: proofLink })
      });
      
      const data = await res.json();
      
      if (data.success) {
        alert(data.message); // Simple feedback
        setSelectedTask(null); // Close modal
        setProofLink(""); // Clear input
        fetchTasks(); // Refresh list to show status change
      }
    } catch (error) {
      alert("Submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTaskVisuals = (category: string) => {
    switch(category) {
      case 'dev': return { icon: Code2, color: "text-orange-600 bg-orange-50" };
      case 'writing': return { icon: PenTool, color: "text-purple-600 bg-purple-50" };
      case 'event': return { icon: Calendar, color: "text-green-600 bg-green-50" };
      default: return { icon: Code2, color: "text-blue-600 bg-blue-50" };
    }
  };

  return (
    <div className="flex-1 h-full overflow-auto bg-gray-50/50 w-full p-8 pt-20 md:pt-8 relative">
      <div className="mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
            <h1 className="text-2xl font-bold text-gray-900">Opportunity Board</h1>
            <div className="flex items-center gap-2 mt-1">
                <span className={`h-2 w-2 rounded-full ${loading ? 'bg-yellow-400' : 'bg-green-500'}`}></span>
                <p className="text-gray-500 text-sm">
                {loading ? "Syncing..." : "Live Data Feed Active"}
                </p>
            </div>
            </div>
            <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search gigs..." 
                  className="pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1954C6]"
                />
             </div>
             <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
               <Filter className="h-4 w-4" /> Filter
             </button>
          </div>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-blue-600" /></div>
        ) : (
          <div className="grid gap-4">
            {tasks.map((task) => {
              const visuals = getTaskVisuals(task.category);
              const Icon = visuals.icon;
              const isCompleted = task.status === 'review' || task.status === 'completed';

              return (
                <div key={task.id} className={`group flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm transition-all ${isCompleted ? 'opacity-60 border-gray-100' : 'hover:border-blue-300 hover:shadow-md'}`}>
                  <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${isCompleted ? 'bg-gray-100 text-gray-400' : visuals.color}`}>
                      {isCompleted ? <CheckCircle2 className="h-6 w-6"/> : <Icon className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className={`font-bold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900 group-hover:text-[#1954C6]'}`}>{task.title}</h3>
                      <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
                        <span className="font-medium text-gray-700">{task.provider}</span>
                        <span>•</span>
                        <span>{task.type}</span>
                        {!isCompleted && (
                            <span className="flex items-center gap-1 text-orange-600 ml-2">
                                <Clock className="h-3 w-3" /> {task.deadline}
                            </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    {isCompleted ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">Completed</span>
                    ) : (
                        <>
                            <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-sm font-bold text-yellow-700 border border-yellow-200">
                            ⚡ {task.reward} XP
                            </div>
                            <button 
                                onClick={() => setSelectedTask(task)}
                                className="flex items-center gap-1 text-sm font-medium text-[#1954C6] hover:underline"
                            >
                                View Details <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* --- SUBMISSION MODAL --- */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex items-start justify-between border-b border-gray-100 pb-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{selectedTask.title}</h2>
                        <p className="text-sm text-gray-500 mt-1">Provided by {selectedTask.provider}</p>
                    </div>
                    <button onClick={() => setSelectedTask(null)} className="text-gray-400 hover:text-gray-600"><X className="h-6 w-6"/></button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                        <strong>Task Requirement:</strong> Please submit a verifiable link to your work (e.g., GitHub Pull Request, Tweet, or Google Doc).
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Proof of Work URL</label>
                        <div className="relative">
                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input 
                                required
                                type="url" 
                                placeholder="https://github.com/..."
                                value={proofLink}
                                onChange={(e) => setProofLink(e.target.value)}
                                className="block w-full rounded-lg border border-gray-300 pl-10 pr-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button 
                            type="button"
                            onClick={() => setSelectedTask(null)}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 rounded-lg bg-[#1954C6] px-6 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <><Loader2 className="h-4 w-4 animate-spin"/> Verifying...</>
                            ) : (
                                "Submit Work"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}

    </div>
  );
}