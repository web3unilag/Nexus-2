import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Trophy, Medal, Crown, Search, Filter, 
  ArrowUp, ShieldCheck, Loader2
} from 'lucide-react';

export function LeaderboardPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('xp', { ascending: false })
      .limit(50);

    if (!error && data) setUsers(data);
    setLoading(false);
  };

  // Helper to get initials
  const getInitials = (name: string) => name ? name.substring(0, 2).toUpperCase() : '??';

  // Filter Logic
  const filteredUsers = filter === 'All' 
    ? users 
    : users.filter(u => u.role === filter);

  // Top 3 for Podium
  const top3 = filteredUsers.slice(0, 3);
  const rest = filteredUsers.slice(3);

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC] p-8 h-full">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Leaderboard</h1>
            <p className="text-gray-500 mt-2">Top performing students across all faculties.</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-2 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
            {['All', 'Developer', 'Designer', 'Writer'].map((role) => (
              <button
                key={role}
                onClick={() => setFilter(role)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  filter === role 
                    ? 'bg-gray-900 text-white shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
           <div className="flex justify-center py-20"><Loader2 className="animate-spin h-8 w-8 text-blue-600"/></div>
        ) : (
          <>
            {/* PODIUM SECTION */}
            {top3.length >= 3 && (
              <div className="mb-12 grid grid-cols-3 items-end gap-4 px-4 sm:px-20">
                
                {/* 2nd Place */}
                <div className="flex flex-col items-center">
                   <div className="relative mb-4 h-20 w-20 rounded-full border-4 border-gray-200 bg-white shadow-md">
                      <div className="flex h-full w-full items-center justify-center text-xl font-bold text-gray-400">
                        {getInitials(top3[1].username || top3[1].email)}
                      </div>
                      <div className="absolute -bottom-3 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gray-300 font-bold text-white shadow-sm">2</div>
                   </div>
                   <h3 className="font-bold text-gray-900 line-clamp-1">{top3[1].username || "Student"}</h3>
                   <span className="text-xs font-bold text-blue-600">{top3[1].xp} XP</span>
                   <div className="mt-4 h-24 w-full rounded-t-2xl bg-gray-100 opacity-50"></div>
                </div>

                {/* 1st Place */}
                <div className="flex flex-col items-center z-10">
                   <Crown className="mb-2 h-8 w-8 text-yellow-500 fill-yellow-500 animate-bounce" />
                   <div className="relative mb-4 h-24 w-24 rounded-full border-4 border-yellow-100 bg-white shadow-xl">
                      <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-yellow-600">
                        {getInitials(top3[0].username || top3[0].email)}
                      </div>
                      <div className="absolute -bottom-3 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-yellow-500 font-bold text-white shadow-md">1</div>
                   </div>
                   <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{top3[0].username || "Student"}</h3>
                   <span className="text-sm font-bold text-blue-600">{top3[0].xp} XP</span>
                   <div className="mt-4 h-32 w-full rounded-t-2xl bg-gradient-to-b from-yellow-50 to-white border-t border-yellow-100 shadow-sm"></div>
                </div>

                {/* 3rd Place */}
                <div className="flex flex-col items-center">
                   <div className="relative mb-4 h-20 w-20 rounded-full border-4 border-orange-100 bg-white shadow-md">
                      <div className="flex h-full w-full items-center justify-center text-xl font-bold text-orange-400">
                         {getInitials(top3[2].username || top3[2].email)}
                      </div>
                      <div className="absolute -bottom-3 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-orange-300 font-bold text-white shadow-sm">3</div>
                   </div>
                   <h3 className="font-bold text-gray-900 line-clamp-1">{top3[2].username || "Student"}</h3>
                   <span className="text-xs font-bold text-blue-600">{top3[2].xp} XP</span>
                   <div className="mt-4 h-20 w-full rounded-t-2xl bg-orange-50 opacity-50"></div>
                </div>

              </div>
            )}

            {/* REST OF THE LIST */}
            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-bold">Rank</th>
                    <th className="px-6 py-4 font-bold">Student</th>
                    <th className="px-6 py-4 font-bold hidden sm:table-cell">Role</th>
                    <th className="px-6 py-4 font-bold hidden sm:table-cell">Faculty</th>
                    <th className="px-6 py-4 font-bold text-right">XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rest.map((user, index) => (
                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-500">#{index + 4}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">
                            {getInitials(user.username || user.email)}
                          </div>
                          <div className="font-medium text-gray-900">{user.username || user.email.split('@')[0]}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">{user.faculty}</td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">{user.xp} XP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {rest.length === 0 && (
                <div className="p-12 text-center text-gray-500">
                   No other students found in this category.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}