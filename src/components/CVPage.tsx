import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  ShieldCheck, Share2, Download, MapPin, 
  Calendar, Mail, Github, Disc, Award, 
  CheckCircle2, Hexagon, Fingerprint, Loader2 
} from 'lucide-react';

export function CVPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data);
    }
    setLoading(false);
  };

  if (loading) return <div className="flex h-full items-center justify-center"><Loader2 className="animate-spin text-blue-600"/></div>;
  if (!profile) return <div className="p-8">Please log in.</div>;

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC] p-8 h-full">
      <div className="mx-auto max-w-4xl">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center mb-8">
           <div>
             <h1 className="text-3xl font-bold text-gray-900">Nexus Identity</h1>
             <p className="text-gray-500 mt-1">Your verifiable on-chain professional reputation.</p>
           </div>
           <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 shadow-sm transition-all">
                <Share2 className="h-4 w-4" /> Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1954C6] text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
                <Download className="h-4 w-4" /> Export PDF
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* LEFT COLUMN: THE ID CARD */}
            <div className="md:col-span-1">
                <div className="relative overflow-hidden rounded-2xl bg-[#0F172A] text-white p-6 shadow-2xl">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 mb-4">
                           <div className="h-full w-full rounded-full bg-[#0F172A] flex items-center justify-center text-3xl font-bold">
                              {profile.username?.substring(0,2).toUpperCase() || "ST"}
                           </div>
                        </div>
                        
                        <h2 className="text-xl font-bold">{profile.username || "Student Name"}</h2>
                        <p className="text-blue-300 text-sm mb-6">{profile.role} • {profile.rank}</p>

                        <div className="w-full grid grid-cols-2 gap-4 border-t border-gray-800 pt-6">
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wider">XP Score</p>
                                <p className="text-xl font-bold text-white">{profile.xp}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Level</p>
                                <p className="text-xl font-bold text-white">4</p>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 bg-gray-900/50 px-3 py-1.5 rounded-full border border-gray-800">
                           <Fingerprint className="h-3 w-3" />
                           <span className="font-mono">ID: {profile.id.substring(0, 8)}...</span>
                        </div>
                    </div>
                </div>

                {/* CONNECTED ACCOUNTS */}
                <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                   <h3 className="font-bold text-gray-900 mb-4 text-sm">Verifiable Connections</h3>
                   <div className="space-y-3">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <Disc className="h-5 w-5 text-[#5865F2]" />
                            <span className="text-sm font-medium text-gray-600">Discord</span>
                         </div>
                         <CheckCircle2 className="h-5 w-5 text-green-500" />
                      </div>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <Github className="h-5 w-5 text-gray-900" />
                            <span className="text-sm font-medium text-gray-600">GitHub</span>
                         </div>
                         {profile.github_connected ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                         ) : (
                            <span className="text-xs text-gray-400">Not Linked</span>
                         )}
                      </div>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-gray-400" />
                            <span className="text-sm font-medium text-gray-600">Email</span>
                         </div>
                         <CheckCircle2 className="h-5 w-5 text-green-500" />
                      </div>
                   </div>
                </div>
            </div>

            {/* RIGHT COLUMN: DETAILED STATS */}
            <div className="md:col-span-2 space-y-6">
               
               {/* ACADEMIC INFO */}
               <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                     <ShieldCheck className="h-5 w-5 text-blue-600" /> Academic Standing
                  </h3>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                     <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Institution</p>
                        <p className="font-medium text-gray-900 flex items-center gap-2">
                           <MapPin className="h-4 w-4 text-gray-400" /> University of Lagos
                        </p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Faculty</p>
                        <p className="font-medium text-gray-900">{profile.faculty}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Department</p>
                        <p className="font-medium text-gray-900">{profile.department}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Year / Level</p>
                        <p className="font-medium text-gray-900">{profile.level}</p>
                     </div>
                  </div>
               </div>

               {/* SKILLS & BADGES */}
               <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                     <Award className="h-5 w-5 text-purple-600" /> Earned Badges
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     
                     {/* BADGE 1 */}
                     <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                        <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                           <Hexagon className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900">Nexus {profile.rank}</h4>
                           <p className="text-xs text-blue-600">Minted Feb 2026</p>
                        </div>
                     </div>

                     {/* BADGE 2 (Placeholder) */}
                     <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-all opacity-50 grayscale">
                        <div className="h-12 w-12 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                           <Award className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900">Contibutor I</h4>
                           <p className="text-xs text-gray-500">Locked</p>
                        </div>
                     </div>

                  </div>
               </div>

            </div>
        </div>

      </div>
    </div>
  );
}