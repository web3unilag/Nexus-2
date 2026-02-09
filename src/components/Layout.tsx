import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Trophy, 
  Wallet, 
  FileText, 
  LogOut, 
  Settings,
  ShieldCheck,
  Menu
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Briefcase, label: 'Opportunities', path: '/earn' }, // Updated to match our new page
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: Settings, label: 'Admin Console', path: '/admin' },
    { icon: Wallet, label: 'My Wallet', path: '/wallet' },
    { icon: FileText, label: 'My CV', path: '/cv' },
    
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      
      {/* SIDEBAR */}
      <aside className="hidden w-64 flex-col border-r border-gray-200 bg-white md:flex">
        
        {/* Logo Area */}
        <div className="flex h-20 items-center gap-3 border-b border-gray-100 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1954C6] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-gray-900">Nexus</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-blue-50 text-[#1954C6]' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'text-[#1954C6]' : 'text-gray-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User / Logout */}
        <div className="border-t border-gray-100 p-4">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header (Visible only on small screens) */}
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:hidden">
           <div className="flex items-center gap-2">
             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1954C6] text-white">
               <ShieldCheck className="h-5 w-5" />
             </div>
             <span className="font-bold text-gray-900">Nexus</span>
           </div>
           <button className="text-gray-500"><Menu className="h-6 w-6"/></button>
        </header>

        {/* The Page Content Renders Here */}
        <Outlet />
      </div>
    </div>
  );
}