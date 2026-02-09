import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase'; 
import { 
  School, Github, Disc, CheckCircle2, Loader2, Award, 
  ArrowRight, Code2, PenTool, Palette, Users, BrainCircuit, AlertCircle, RefreshCw
} from 'lucide-react';

// --- DATA: REAL UNILAG FACULTIES ---
const FACULTIES = [
  "Arts",
  "Basic Medical Sciences",
  "Clinical Sciences",
  "Dental Sciences",
  "Education",
  "Engineering",
  "Environmental Sciences",
  "Law",
  "Management Sciences",
  "Pharmacy",
  "Science",
  "Social Sciences"
];

// --- DATA: EXPANDED QUIZ POOL ---
// We will pick 3 random questions from this pool for each user
const QUIZ_POOL: any = {
  Developer: [
    { q: "What is the difference between 'memory' and 'calldata' in Solidity?", options: ["Calldata is immutable, Memory is mutable", "They are identical", "Memory is cheaper", "Calldata is for storage"], correct: 0 },
    { q: "Which hook handles side effects in React?", options: ["useState", "useEffect", "useContext", "useReducer"], correct: 1 },
    { q: "What is 'Gas' in Ethereum?", options: ["Network speed", "Computational cost unit", "ETH price", "Validator reward"], correct: 1 },
    { q: "What acts as the bridge between a web browser and the blockchain?", options: ["Node.js", "JSON-RPC Provider", "SQL Database", "DNS Server"], correct: 1 },
    { q: "Which of these is a Layer 2 scaling solution?", options: ["Solana", "Arbitrum", "Bitcoin", "Ethereum"], correct: 1 },
    { q: "What is the danger of a 'Reentrancy Attack'?", options: ["High gas fees", "Function calling itself before state update", "Lost private keys", "Slow transactions"], correct: 1 }
  ],
  Designer: [
    { q: "What is the '8pt Grid System' used for?", options: ["Color Theory", "Typography", "Consistent Spacing", "Icon Design"], correct: 2 },
    { q: "Which file format is best for scalable vectors?", options: ["JPG", "PNG", "SVG", "GIF"], correct: 2 },
    { q: "What does 'Affordance' mean in UX?", options: ["Product cost", "Clues on how to use an object", "Contrast ratio", "Load speed"], correct: 1 },
    { q: "In color theory, what does 'Satuation' refer to?", options: ["Brightness", "Intensity/Purity of color", "The hue itself", "Transparency"], correct: 1 },
    { q: "What is the primary goal of a 'Wireframe'?", options: ["Final visual polish", "Structure and layout", "Interaction animations", "Code generation"], correct: 1 }
  ],
  Writer: [
    { q: "What is the purpose of a Whitepaper?", options: ["Marketing hype", "Technical/Architectural explanation", "Legal disclaimer", "Team bios"], correct: 1 },
    { q: "Which is best for SEO?", options: ["Keyword stuffing", "High-quality relevance", "Hidden text", "Duplicate content"], correct: 1 },
    { q: "What is a DAO proposal often called?", options: ["RFC", "BIP", "EIP", "Proposal (e.g., NGP-1)"], correct: 3 },
    { q: "What does 'EL15' mean in technical writing?", options: ["Explain Like I'm 5", "Ethereum Level 15", "Error Log 15", "Edit Line 15"], correct: 0 },
    { q: "Which section is crucial for a developer tutorial?", options: ["History of the internet", "Prerequisites", "Author biography", "Stock photos"], correct: 1 }
  ],
  Community: [
    { q: "What is a 'Sybil Attack'?", options: ["Wallet hack", "Fake identities spamming influence", "Discord ban", "Phishing"], correct: 1 },
    { q: "What is the role of a Moderator?", options: ["Ban everyone", "Facilitate healthy discussion", "Promote tokens", "Write code"], correct: 1 },
    { q: "What is a POAP?", options: ["Proof of Attendance Protocol", "Proof of Active Participation", "Protocol of Assets", "People of All Places"], correct: 0 },
    { q: "What is the best way to handle FUD (Fear, Uncertainty, Doubt)?", options: ["Ignore it", "Transparent, factual communication", "Ban the user immediately", "Delete the server"], correct: 1 },
    { q: "What metric best measures community health?", options: ["Total member count", "Active Daily Users (ADU)", "Token price", "Number of emojis"], correct: 1 }
  ]
};

export function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // State
  const [formData, setFormData] = useState({
    matricNo: "",
    faculty: "",
    department: "",
    level: "100 Lvl",
    role: "", 
    discordConnected: false, 
    githubConnected: false
  });

  // Quiz State
  const [activeQuestions, setActiveQuestions] = useState<any[]>([]);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([-1, -1, -1]); 

  // --- 1. INITIALIZATION ---
  useEffect(() => {
    // A. Matric check
    const savedMatric = localStorage.getItem('nexus_matric_temp');
    if (savedMatric) setFormData(prev => ({ ...prev, matricNo: savedMatric }));

    // B. Session Check
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setCurrentUser(session.user);
        setFormData(prev => ({ ...prev, discordConnected: true }));
        setSessionLoading(false);
      } else {
        // Fallback for redirect flow
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
          if (session?.user) {
            setCurrentUser(session.user);
            setFormData(prev => ({ ...prev, discordConnected: true }));
            setSessionLoading(false);
          }
        });
        return () => subscription.unsubscribe();
      }
    };
    checkSession();
  }, []);

  // --- 2. QUIZ RANDOMIZER ---
  const generateQuiz = (role: string) => {
    const pool = QUIZ_POOL[role];
    if (!pool) return;
    
    // Shuffle and pick 3
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    setActiveQuestions(shuffled.slice(0, 3));
    setQuizAnswers([-1, -1, -1]);
    setQuizScore(0);
  };

  const handleRoleSelect = (role: string) => {
    setFormData({ ...formData, role });
    generateQuiz(role);
  };

  // --- 3. SCORING ENGINE ---
  const calculateScore = () => {
    let score = 0;
    activeQuestions.forEach((q, i) => {
      if (quizAnswers[i] === q.correct) score++;
    });
    setQuizScore(score);
    return score;
  };

  const getTier = () => {
    // BENCHMARKS
    // 3/3 Correct -> Adept
    // 2/3 Correct -> Apprentice
    // 0-1 Correct -> Novice
    
    let baseXP = 400; // Novice Base
    let rank = "Novice";
    let color = "text-gray-600";
    let bg = "bg-gray-100";

    if (quizScore === 3) {
      rank = "Adept";
      baseXP = 800;
      color = "text-purple-600";
      bg = "bg-purple-100";
    } else if (quizScore === 2) {
      rank = "Apprentice";
      baseXP = 600;
      color = "text-blue-600";
      bg = "bg-blue-100";
    }

    // BONUSES
    if (formData.githubConnected) baseXP += 200;
    if (formData.discordConnected) baseXP += 100;

    return { name: rank, color, bg, xp: baseXP };
  };

  const tier = getTier();

  // --- 4. NAVIGATION HANDLERS ---
  const handleNext = () => {
    if (step === 1) {
      if (!formData.matricNo || !formData.faculty || !formData.department) {
        alert("Please complete your academic profile.");
        return;
      }
      setStep(2);
    } else if (step === 4) {
      if (quizAnswers.includes(-1)) {
        alert("Please answer all questions.");
        return;
      }
      calculateScore();
      setStep(5);
    } else if (step < 5) {
      setStep(step + 1);
    }
  };

  // --- AUTO ADVANCE STEP 5 ---
  useEffect(() => {
    if (step === 5) {
      const timer = setTimeout(() => setStep(6), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // --- 5. SAVING TO DB ---
  const finishOnboarding = async () => {
    setSaving(true);
    if (!currentUser) return;

    const profileData = {
      id: currentUser.id,
      email: currentUser.email,
      matric_no: formData.matricNo,
      role: formData.role,
      faculty: formData.faculty,
      department: formData.department,
      level: formData.level,
      xp: tier.xp,
      rank: tier.name,
      discord_connected: true,
      github_connected: formData.githubConnected
    };

    const { error } = await supabase.from('profiles').upsert(profileData);
    
    if (error) {
      console.error(error);
      alert("Save failed. Check console.");
      setSaving(false);
    } else {
      localStorage.removeItem('nexus_matric_temp');
      navigate('/dashboard');
    }
  };

  // --- RENDER HELPERS ---
  if (sessionLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-blue-600"/></div>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-4">
      <div className="w-full max-w-2xl">
        
        {/* Progress Bar */}
        <div className="mb-8 flex items-center justify-between px-2">
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <div key={s} className={`h-2 flex-1 mx-1 rounded-full transition-all ${step >= s ? 'bg-[#1954C6]' : 'bg-gray-200'}`}></div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-xl border border-gray-100 min-h-[550px] flex flex-col">
          
          {/* STEP 1: ACADEMIC DETAILS */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-gray-900">Academic Profile</h2>
              <p className="text-gray-500 mb-6">Welcome, <span className="text-[#1954C6] font-bold">{currentUser?.email}</span>.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Matric Number</label>
                  <input 
                    value={formData.matricNo}
                    onChange={(e) => setFormData({...formData, matricNo: e.target.value})}
                    placeholder="e.g. 190407025"
                    className="w-full rounded-lg border border-gray-300 p-3 bg-gray-50 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Faculty</label>
                  <select 
                    className="w-full rounded-lg border border-gray-300 p-3 bg-white"
                    value={formData.faculty}
                    onChange={(e) => setFormData({...formData, faculty: e.target.value})}
                  >
                    <option value="">Select Faculty...</option>
                    {FACULTIES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <input 
                    placeholder="e.g. Mechanical Engineering"
                    className="w-full rounded-lg border border-gray-300 p-3"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                  <select 
                    className="w-full rounded-lg border border-gray-300 p-3 bg-white"
                    value={formData.level}
                    onChange={(e) => setFormData({...formData, level: e.target.value})}
                  >
                    <option>100 Lvl</option>
                    <option>200 Lvl</option>
                    <option>300 Lvl</option>
                    <option>400 Lvl</option>
                    <option>500 Lvl</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ROLE SELECTION */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
               <h2 className="text-2xl font-bold text-gray-900">Select Your Path</h2>
               <p className="text-gray-500 mb-6">How do you intend to contribute to the ecosystem?</p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {[
                   { id: 'Developer', icon: Code2, label: 'Developer', desc: 'Smart Contracts, Frontend, Backend' },
                   { id: 'Designer', icon: Palette, label: 'Product Designer', desc: 'UI/UX, Graphic Design, Branding' },
                   { id: 'Writer', icon: PenTool, label: 'Technical Writer', desc: 'Documentation, Articles, Research' },
                   { id: 'Community', icon: Users, label: 'Community Manager', desc: 'Moderation, Events, Governance' },
                 ].map((role) => (
                   <button
                     key={role.id}
                     onClick={() => handleRoleSelect(role.id)}
                     className={`flex flex-col items-start rounded-xl border p-4 transition-all ${
                       formData.role === role.id 
                         ? 'border-[#1954C6] bg-blue-50 ring-1 ring-[#1954C6]' 
                         : 'border-gray-200 hover:border-blue-300'
                     }`}
                   >
                     <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${formData.role === role.id ? 'bg-[#1954C6] text-white' : 'bg-gray-100 text-gray-600'}`}>
                       <role.icon className="h-6 w-6" />
                     </div>
                     <span className="font-bold text-gray-900">{role.label}</span>
                     <span className="text-xs text-gray-500 mt-1 text-left">{role.desc}</span>
                   </button>
                 ))}
               </div>
            </div>
          )}

          {/* STEP 3: INTEGRATIONS */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-gray-900">Proof of History</h2>
              <p className="text-gray-500 mb-6">Verify your past work to earn initial XP bonuses.</p>
              
              <div className="space-y-4">
                <div className="flex w-full items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5865F2] text-white"><Disc className="h-6 w-6" /></div>
                    <div><h3 className="font-bold text-gray-900">Discord</h3><p className="text-sm text-gray-500">Connected</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">+100 XP</span>
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                </div>

                {formData.role === 'Developer' && (
                    <button 
                    onClick={() => setFormData(prev => ({ ...prev, githubConnected: !prev.githubConnected }))}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 transition-all ${formData.githubConnected ? 'border-green-200 bg-green-50' : 'border-gray-200 hover:border-blue-300'}`}
                    >
                    <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900 text-white"><Github className="h-6 w-6" /></div>
                        <div className="text-left"><h3 className="font-bold text-gray-900">GitHub</h3><p className="text-sm text-gray-500">Import commit history</p></div>
                    </div>
                    {formData.githubConnected ? (
                        <div className="flex items-center gap-2">
                           <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">+200 XP</span>
                           <CheckCircle2 className="h-6 w-6 text-green-600" />
                        </div>
                    ) : <span className="text-sm font-bold text-blue-600">Connect</span>}
                    </button>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: SKILL QUIZ */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center justify-between mb-4">
                 <h2 className="text-2xl font-bold text-gray-900">Skill Assessment</h2>
                 <button onClick={() => generateQuiz(formData.role)} className="text-xs flex items-center gap-1 text-gray-400 hover:text-blue-600">
                    <RefreshCw className="h-3 w-3" /> New Questions
                 </button>
              </div>
              
              <div className="space-y-6">
                 {activeQuestions.map((q: any, qIndex: number) => (
                    <div key={qIndex} className="p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                        <p className="font-medium text-gray-900 mb-3">{qIndex + 1}. {q.q}</p>
                        <div className="space-y-2">
                           {q.options.map((opt: string, optIndex: number) => (
                               <button
                                 key={optIndex}
                                 onClick={() => {
                                     const newAns = [...quizAnswers];
                                     newAns[qIndex] = optIndex;
                                     setQuizAnswers(newAns);
                                 }}
                                 className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                                     quizAnswers[qIndex] === optIndex 
                                     ? 'bg-[#1954C6] text-white shadow-sm' 
                                     : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                                 }`}
                               >
                                   {opt}
                               </button>
                           ))}
                        </div>
                    </div>
                 ))}
              </div>
            </div>
          )}

          {/* STEP 5: CALCULATION */}
          {step === 5 && (
            <div className="flex flex-col items-center justify-center flex-1 text-center animate-in fade-in zoom-in duration-500">
                <BrainCircuit className="h-16 w-16 text-[#1954C6] animate-pulse mb-4" />
                <h2 className="text-xl font-bold text-gray-900">Calculating VSS Score...</h2>
                <div className="mt-6 space-y-3 text-sm text-gray-500 font-mono w-full max-w-xs mx-auto text-left">
                   <div className="flex justify-between"><span>Quiz Accuracy:</span> <span className="font-bold text-gray-900">{Math.round((quizScore / 3) * 100)}%</span></div>
                   <div className="flex justify-between"><span>Discord Bonus:</span> <span className="text-green-600">+100 XP</span></div>
                   {formData.githubConnected && <div className="flex justify-between"><span>GitHub Bonus:</span> <span className="text-green-600">+200 XP</span></div>}
                   <div className="h-px bg-gray-200 my-2"></div>
                   <div className="flex justify-between text-[#1954C6] font-bold"><span>Initial XP:</span> <span>{tier.xp}</span></div>
                </div>
            </div>
          )}

          {/* STEP 6: REVEAL */}
          {step === 6 && (
            <div className="flex flex-col items-center justify-center flex-1 text-center animate-in fade-in zoom-in duration-700">
               <Award className={`h-24 w-24 ${tier.color} mb-4 drop-shadow-lg`} />
               
               <span className={`rounded-full ${tier.bg} px-4 py-1 text-sm font-bold ${tier.color} mb-2`}>
                 {tier.name.toUpperCase()} TIER
               </span>
               <h1 className="text-3xl font-bold text-gray-900">Nexus {tier.name}</h1>
               <p className="mt-2 text-gray-500 max-w-sm mx-auto">
                 Identity minted on Supabase.
               </p>

               <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-sm">
                 <div className="rounded-lg bg-gray-50 p-4">
                   <div className="text-2xl font-bold text-[#1954C6]">{tier.xp}</div>
                   <div className="text-xs text-gray-500 uppercase tracking-wider">Total XP</div>
                 </div>
                 <div className="rounded-lg bg-gray-50 p-4">
                   <div className="text-2xl font-bold text-gray-900">{quizScore}/3</div>
                   <div className="text-xs text-gray-500 uppercase tracking-wider">Quiz Score</div>
                 </div>
               </div>
            </div>
          )}

          {/* CONTROLS */}
          {step !== 5 && (
            <div className="mt-auto pt-8 flex justify-end border-t border-gray-100">
              {step === 6 ? (
                <button 
                  onClick={finishOnboarding}
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-[#1954C6] px-8 py-3 font-bold text-white shadow-lg hover:bg-blue-700 transition-all"
                >
                  {saving ? <Loader2 className="animate-spin h-5 w-5"/> : "Enter Dashboard"}
                </button>
              ) : (
                <button 
                  onClick={step === 5 ? undefined : handleNext} 
                  className="flex items-center gap-2 rounded-xl bg-[#1954C6] px-6 py-3 font-bold text-white hover:bg-blue-700 transition-all"
                >
                  {step === 4 ? "Submit" : "Continue"} <ArrowRight className="h-5 w-5" />
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}