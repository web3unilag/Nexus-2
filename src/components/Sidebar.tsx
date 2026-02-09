import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Trophy, 
  Briefcase, 
  UserCircle, 
  Wallet,
  LogOut,
  Menu, // New Icon for Hamburger
  X     // New Icon for Close
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile menu automatically when the user changes pages
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: CheckSquare, label: 'My Tasks', path: '/tasks' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: Briefcase, label: 'Alpha Board', path: '/alpha-board' },
    { icon: Wallet, label: 'My Wallet', path: '/wallet' },
    { icon: UserCircle, label: 'My CV', path: '/profile' },
  ];

  // Helper component for the Navigation Links to avoid repeating code
  const NavLinks = () => (
    <div className="space-y-1 py-6 px-3">
      {menuItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
              isActive 
                ? 'bg-blue-50 text-[#1954C6]' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon className={`h-5 w-5 ${isActive ? 'text-[#1954C6]' : 'text-gray-400 group-hover:text-gray-500'}`} />
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* --- MOBILE HEADER (Visible only on small screens) --- */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 font-bold text-[#1954C6]">
          <img src="/logo.png" alt="Nexus" className="h-8 w-8 object-contain" />
          <span className="text-lg tracking-tight">Nexus</span>
        </div>
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* --- MOBILE SLIDE-OUT MENU (Overlay) --- */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)}>
          <div 
            className="absolute right-0 top-0 h-full w-64 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the menu
          >
            <div className="flex h-16 items-center justify-between border-b border-gray-100 px-6">
              <span className="font-bold text-gray-900">Menu</span>
              <button onClick={() => setIsOpen(false)} className="text-gray-500">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <NavLinks />

            <div className="absolute bottom-0 w-full border-t border-gray-100 p-4">
              <button 
                onClick={() => navigate('/login')}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- DESKTOP SIDEBAR (Hidden on mobile) --- */}
      <div className="hidden md:flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
        <div className="flex h-20 items-center border-b border-gray-100 px-6">
          <div className="flex items-center gap-2 font-bold text-[#1954C6]">
            <div className="h-8 w-8 rounded-lg bg-blue-50 p-1.5 flex items-center justify-center">
               <img src="/logo.png" alt="Nexus" className="h-full w-full object-contain" />
            </div>
            <span className="text-lg tracking-tight">Nexus</span>
          </div>
        </div>

        <div className="flex-1">
          <NavLinks />
        </div>

        <div className="border-t border-gray-100 p-4">
          <button 
            onClick={() => navigate('/login')}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
}