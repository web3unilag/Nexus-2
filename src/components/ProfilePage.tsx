import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Globe, 
  Edit3, 
  Plus, 
  Save, 
  X, 
  ShieldCheck, 
  Linkedin, 
  Twitter,
  Loader2,
  CheckCircle // Added for success feedback
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';

const skillData = [
  { subject: 'Development', A: 120, fullMark: 150 },
  { subject: 'Writing', A: 98, fullMark: 150 },
  { subject: 'Governance', A: 86, fullMark: 150 },
  { subject: 'Community', A: 99, fullMark: 150 },
  { subject: 'Design', A: 85, fullMark: 150 },
  { subject: 'DeFi Logic', A: 65, fullMark: 150 },
];

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [avatarMode, setAvatarMode] = useState<'photo' | 'nft'>('nft');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false); // New state for saving status

  const [profile, setProfile] = useState({
    name: "",
    role: "",
    bio: "",
    department: "",
    level: "",
    location: "",
    website: ""
  });

  // Fetch Data
  useEffect(() => {
    fetch('http://localhost:5000/api/user')
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch profile:", err);
        setLoading(false);
      });
  }, []);

  // --- NEW: Handle Save ---
  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('http://localhost:5000/api/user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });

      if (response.ok) {
        setIsEditing(false); // Exit edit mode
        // Optional: Add a toast notification here later
      } else {
        alert("Failed to save changes.");
      }
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Error connecting to server.");
    } finally {
      setSaving(false);
    }
  };

  const [experiences, setExperiences] = useState([
    {
      id: 1,
      role: "Frontend Intern",
      company: "Cowrywise",
      date: "Jun 2025 - Dec 2025",
      desc: "Built responsive UI components for the savings dashboard using React and Tailwind."
    }
  ]);

  if (loading) {
    return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-blue-600"/></div>;
  }

  return (
    <div className="flex-1 h-full overflow-auto bg-gray-50/50 w-full">
      
      {/* Banner */}
      <div className="h-48 w-full bg-gradient-to-r from-[#1954C6] to-blue-900 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-6 right-8">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md hover:bg-white/20 transition"
          >
            {isEditing ? <><X className="h-4 w-4"/> Cancel</> : <><Edit3 className="h-4 w-4"/> Edit Profile</>}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-8 pb-12">
        <div className="relative -mt-20 mb-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-start gap-8">
            
            {/* Avatar Section */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative h-32 w-32 rounded-2xl border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                {avatarMode === 'photo' ? (
                  <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" alt="User" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full bg-slate-900 flex items-center justify-center text-xs text-blue-400 font-mono p-2 text-center">
                    <ShieldCheck className="h-8 w-8 mb-1 mx-auto" />
                    <div>NEXUS ID<br/>#8821</div>
                  </div>
                )}
                {isEditing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs cursor-pointer hover:bg-black/60">
                    Upload
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 rounded-full bg-gray-100 p-1">
                <button onClick={() => setAvatarMode('photo')} className={`rounded-full px-3 py-1 text-xs font-medium transition ${avatarMode === 'photo' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Photo</button>
                <button onClick={() => setAvatarMode('nft')} className={`rounded-full px-3 py-1 text-xs font-medium transition ${avatarMode === 'nft' ? 'bg-[#1954C6] shadow-sm text-white' : 'text-gray-500'}`}>NFT</button>
              </div>
            </div>

            {/* Info Section - Now with Connected Inputs */}
            <div className="flex-1 w-full">
              {isEditing ? (
                <div className="space-y-4">
                  <input 
                    value={profile.name} 
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full rounded border border-gray-300 p-2 text-2xl font-bold focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Full Name"
                  />
                  <input 
                    value={profile.role} 
                    onChange={(e) => setProfile({...profile, role: e.target.value})}
                    className="w-full rounded border border-gray-300 p-2 text-blue-600 font-medium"
                    placeholder="Role / Title"
                  />
                  <textarea 
                    value={profile.bio} 
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    className="w-full rounded border border-gray-300 p-2 text-sm text-gray-600 h-24 resize-none"
                    placeholder="Bio"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      value={profile.department} 
                      onChange={(e) => setProfile({...profile, department: e.target.value})}
                      className="rounded border border-gray-300 p-2 text-sm"
                      placeholder="Department"
                    />
                    <input 
                      value={profile.location} 
                      onChange={(e) => setProfile({...profile, location: e.target.value})}
                      className="rounded border border-gray-300 p-2 text-sm"
                      placeholder="Location"
                    />
                  </div>
                  
                  {/* SAVE BUTTON */}
                  <button 
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 rounded bg-green-600 px-6 py-2 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {saving ? (
                      <><Loader2 className="h-4 w-4 animate-spin"/> Saving...</>
                    ) : (
                      <><Save className="h-4 w-4" /> Save Changes</>
                    )}
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                      <p className="text-lg font-medium text-[#1954C6]">{profile.role}</p>
                    </div>
                    <div className="flex gap-2">
                      <SocialButton icon={Linkedin} />
                      <SocialButton icon={Twitter} />
                      <SocialButton icon={Globe} />
                    </div>
                  </div>
                  <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">{profile.bio}</p>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {profile.department} • {profile.level}</div>
                    <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {profile.location}</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Charts & Experience Section (Unchanged logic) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-8">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-6 font-bold text-gray-900">Verified Skill Matrix</h3>
              <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                    <Radar name="Skills" dataKey="A" stroke="#1954C6" fill="#1954C6" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-center">
                 <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Top 5% in Writing</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900 flex items-center gap-2"><Briefcase className="h-5 w-5 text-gray-400" /> Work Experience</h3>
                {isEditing && (
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"><Plus className="h-4 w-4" /> Add Role</button>
                )}
              </div>
              <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-8">
                    <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-gray-300"></div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="font-bold text-gray-900">{exp.role}</h4>
                      <span className="text-sm text-gray-400 font-mono">{exp.date}</span>
                    </div>
                    <p className="text-sm font-medium text-blue-600 mb-2">{exp.company}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

             <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm opacity-80">
              <div className="flex items-center gap-2 mb-6">
                 <h3 className="font-bold text-gray-900">Nexus Activity Protocol</h3>
                 <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500 uppercase">Automated</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3 text-sm">
                  <span className="text-gray-700">Verified Attendance: Starknet Workshop</span>
                  <span className="font-mono text-green-600">+100 XP</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3 text-sm">
                  <span className="text-gray-700">Git Commit: Web3Unilag/Frontend</span>
                  <span className="font-mono text-green-600">+50 XP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialButton({ icon: Icon }: any) {
  return (
    <button className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition">
      <Icon className="h-4 w-4" />
    </button>
  );
}