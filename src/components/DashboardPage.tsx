import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- Add this
import { supabase } from '../lib/supabase';
import { 
  Bell, 
  Loader2, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  Target, 
  Zap,
  PenTool, // <--- Added this
  Code2    // <--- Added this
} from 'lucide-react';

export function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return; // Handle redirect if needed

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);

    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to extract a display name
  const displayName = profile?.username || profile?.email?.split('@')[0] || "Student";
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
        
        {/* Top Header */}
        <header className="flex h-20 items-center justify-between border-b border-gray-100 bg-white px-8 shadow-sm">
          <div>
             <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
             <p className="text-xs text-gray-400">{currentDate}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition-all">
              <Bell className="h-5 w-5 text-gray-500" />
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            {/* User Avatar / Initials */}
            <div className="h-9 w-9 rounded-full bg-[#1954C6] flex items-center justify-center text-white font-bold text-sm shadow-md">
              {displayName.substring(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-auto p-8">
          <div className="mx-auto max-w-6xl space-y-8">
            
            {/* 1. WELCOME SECTION */}
            <div className="flex items-end justify-between">
               <div>
                  <h2 className="text-3xl font-bold text-gray-900">Welcome back, {displayName}! 👋</h2>
                  <p className="text-gray-500 mt-1">Here is what's happening in Web3 Unilag today.</p>
               </div>
               <div className="hidden sm:block">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    System Operational
                  </span>
               </div>
            </div>
            
            {/* 2. STATS ROW */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* XP CARD */}
              <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 group hover:border-blue-200 transition-all">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Zap className="h-16 w-16 text-yellow-500" />
                 </div>
                 <p className="text-sm font-medium text-gray-500">Total XP</p>
                 <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">{loading ? "..." : profile?.xp}</span>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Top 10%</span>
                 </div>
                 <div className="mt-4 h-1.5 w-full rounded-full bg-gray-100">
                    <div className="h-1.5 rounded-full bg-yellow-400" style={{ width: '45%' }}></div>
                 </div>
                 <p className="mt-2 text-xs text-gray-400">450 XP to next level</p>
              </div>

              {/* RANK CARD */}
              <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 group hover:border-purple-200 transition-all">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Trophy className="h-16 w-16 text-purple-500" />
                 </div>
                 <p className="text-sm font-medium text-gray-500">Current Rank</p>
                 <div className="mt-2">
                    <span className="text-2xl font-bold text-gray-900 block">{loading ? "..." : profile?.rank}</span>
                    <span className="text-sm text-purple-600 font-medium">{loading ? "..." : profile?.role} Track</span>
                 </div>
                 <p className="mt-4 text-xs text-gray-400">Verified Identity</p>
              </div>

              {/* TASKS CARD */}
<div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 group hover:border-blue-200 transition-all">
   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Target className="h-16 w-16 text-blue-500" />
   </div>
   <p className="text-sm font-medium text-gray-500">Active Quests</p>
   <div className="mt-2 flex items-baseline gap-2">
      <span className="text-4xl font-bold text-gray-900">6</span>
      <span className="text-xs text-gray-400">Available</span>
   </div>
   
   {/* --- THIS IS THE BUTTON --- */}
   <button 
      onClick={() => navigate('/earn')} 
      className="mt-4 text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
   >
      View Board <ArrowRight className="h-3 w-3"/>
   </button>
</div>
            </div>

            {/* 3. MAIN CONTENT GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* LEFT COLUMN (2/3) - TASKS & OPPORTUNITIES */}
               <div className="lg:col-span-2 space-y-6">
                  
                  {/* FEATURED QUEST */}
                  <div className="rounded-2xl bg-gradient-to-r from-[#1954C6] to-[#0F358E] p-8 text-white shadow-lg relative overflow-hidden">
                     <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
                     <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-5 w-5 text-yellow-300" />
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-100">Recommended for you</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Complete your Github Profile</h3>
                        <p className="text-blue-100 mb-6 max-w-md">Link your repositories to showcase your code quality. This is a requirement for the "Junior Dev" badge.</p>
                        <button className="bg-white text-blue-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all shadow-md">
                           Start Quest (+200 XP)
                        </button>
                     </div>
                  </div>

                  {/* QUEST FEED */}
                  <div>
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">New Opportunities</h3>
                        <button className="text-sm text-blue-600 font-medium hover:underline">See All</button>
                     </div>
                     <div className="space-y-3">
                        {/* MOCK TASK 1 */}
                        <div className="group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600"><PenTool className="h-5 w-5"/></div>
                              <div>
                                 <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Write a thread on Account Abstraction</h4>
                                 <p className="text-xs text-gray-500">Content Creation • High Priority</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                              <span className="text-sm font-bold text-gray-900">300 XP</span>
                              <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                 <ArrowRight className="h-4 w-4"/>
                              </div>
                           </div>
                        </div>

                        {/* MOCK TASK 2 */}
                        <div className="group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600"><Code2 className="h-5 w-5"/></div>
                              <div>
                                 <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Debug the Staking Contract</h4>
                                 <p className="text-xs text-gray-500">Development • Bounty Available</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                              <span className="text-sm font-bold text-gray-900">500 XP</span>
                              <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                 <ArrowRight className="h-4 w-4"/>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

               </div>

               {/* RIGHT COLUMN (1/3) - SIDEBAR */}
               <div className="space-y-6">
                  
                  {/* CALENDAR WIDGET */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                     <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-gray-400" /> Upcoming Events
                     </h3>
                     <div className="space-y-4">
                        <div className="flex gap-3">
                           <div className="flex flex-col items-center justify-center bg-blue-50 text-blue-700 rounded-lg h-12 w-12 shrink-0">
                              <span className="text-xs font-bold">FEB</span>
                              <span className="text-lg font-bold leading-none">12</span>
                           </div>
                           <div>
                              <h4 className="text-sm font-bold text-gray-900">Solidity Workshop</h4>
                              <p className="text-xs text-gray-500">2:00 PM • Engineering Hall</p>
                           </div>
                        </div>
                        <div className="flex gap-3">
                           <div className="flex flex-col items-center justify-center bg-purple-50 text-purple-700 rounded-lg h-12 w-12 shrink-0">
                              <span className="text-xs font-bold">FEB</span>
                              <span className="text-lg font-bold leading-none">18</span>
                           </div>
                           <div>
                              <h4 className="text-sm font-bold text-gray-900">Community Townhall</h4>
                              <p className="text-xs text-gray-500">8:00 PM • Discord Stage</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* RECENT ACTIVITY */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                     <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-gray-400" /> Recent Activity
                     </h3>
                     <div className="space-y-4 relative">
                        {/* Timeline Line */}
                        <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-100"></div>

                        <div className="relative pl-8">
                           <div className="absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-white bg-green-500 shadow-sm"></div>
                           <p className="text-xs text-gray-400 mb-0.5">Just now</p>
                           <p className="text-sm font-medium text-gray-900">Earned <span className="text-green-600 font-bold">+{profile?.xp} XP</span></p>
                           <p className="text-xs text-gray-500">Completed Onboarding</p>
                        </div>
                        <div className="relative pl-8">
                           <div className="absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-white bg-blue-500 shadow-sm"></div>
                           <p className="text-xs text-gray-400 mb-0.5">Just now</p>
                           <p className="text-sm font-medium text-gray-900">Joined <span className="text-blue-600 font-bold">Nexus</span></p>
                           <p className="text-xs text-gray-500">Account Created</p>
                        </div>
                     </div>
                  </div>

               </div>

            </div>

          </div>
        </main>
      </div>
  );
}