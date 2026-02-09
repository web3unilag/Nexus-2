const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware (Allows the frontend to send JSON)
app.use(cors());
app.use(express.json());

// ... existing imports and app setup ...

// --- UPGRADED MOCK DATABASE ---

// ... imports

// --- MOCK DATABASE ---
const USER_PROFILE = {
    name: "Nexus Admin",
    role: "Smart Contract Developer",
    // New fields for Profile Page:
    department: "Mechanical Engineering",
    level: "400 Lvl",
    location: "Lagos, Nigeria",
    bio: "Mechanical Engineering Student @ Unilag. Building decentralized infrastructure on Starknet and Base.",
    website: "github.com/david-builds",
    // Existing fields:
    xp: 12500,
    rank: "Lvl 4 Contributor",
    wallet: "0x71C...9A21"
};

// ... rest of the file (TASKS array, etc.)
// NEW: Richer Task Data to match your UI
const TASKS = [
  {
    id: 1,
    title: "Deploy a Smart Contract on Starknet",
    provider: "Starknet Foundation",
    reward: 500,
    type: "Development",
    difficulty: "Hard",
    deadline: "2 Days left",
    status: "open",
    category: "dev" // Helper for frontend icons
  },
  {
    id: 2,
    title: "Write a Thread: 'Intro to DeFi'",
    provider: "Web3Unilag",
    reward: 150,
    type: "Writing",
    difficulty: "Easy",
    deadline: "5 Hours left",
    status: "open",
    category: "writing"
  },
  {
    id: 3,
    title: "Attend 'Solana Lagos' Meetup",
    provider: "Superteam NG",
    reward: 50,
    type: "Event",
    difficulty: "Easy",
    deadline: "Sat, 12 Feb",
    status: "open",
    category: "event"
  }
];
// ... under TASKS array

const LEADERBOARD = [
    { rank: 1, name: "Zainab A.", handle: "zee_codes", xp: 17000, dept: "Computer Sci", change: "up" },
    { rank: 2, name: "David Adeleke", handle: "david_builds", xp: 16000, dept: "Mechanical Eng", change: "same" }, // This matches your Profile!
    { rank: 3, name: "Michael O.", handle: "mike_stark", xp: 10850, dept: "Law", change: "up" },
    { rank: 4, name: "Sarah J.", handle: "sarah_sol", xp: 9500, dept: "Economics", change: "down" },
    { rank: 5, name: "Tobi B.", handle: "tobi_design", xp: 9200, dept: "Creative Arts", change: "up" },
    { rank: 6, name: "Emmanuel E.", handle: "emmy_dev", xp: 8800, dept: "Systems Eng", change: "same" },
    { rank: 7, name: "Precious N.", handle: "p_resh", xp: 8100, dept: "Medicine", change: "down" },
  ];
  const ALPHA_ITEMS = [
    {
      id: 1,
      category: "Job Opportunity",
      title: "Junior DevRel @ Starkware",
      desc: "Starkware is hiring a Junior Developer Relations for the African region. Remote role. Requires Cairo knowledge.",
      tag: "Paid Role",
      type: "job", // job, airdrop, vote, event
      date: "Posted 2h ago",
      verified: true
    },
    {
      id: 2,
      category: "Airdrop Guide",
      title: "Scroll Mainnet Interaction Strategy",
      desc: "Step-by-step guide to positioning for the potential Scroll airdrop. Cost estimate: $15.",
      tag: "High Potential",
      type: "airdrop",
      date: "Posted 5h ago",
      verified: false
    }
  ];
// ... existing routes ...

// 1. Health Check (To make sure server is alive)
app.get('/', (req, res) => {
    res.send('Nexus Backend is Running! 🚀');
});

// 2. Get User Profile
app.get('/api/user', (req, res) => {
    res.json(USER_PROFILE);
});
// ... existing GET /api/user route

// NEW: Update User Profile
app.post('/api/user', (req, res) => {
    const updates = req.body;
    
    // Merge the new data into the existing USER_PROFILE
    Object.assign(USER_PROFILE, updates);
    
    console.log("Profile Updated:", USER_PROFILE.name); // Log to console so you can see it working
    res.json({ success: true, user: USER_PROFILE });
});

// ... rest of the routes
// 3. Get All Tasks
app.get('/api/tasks', (req, res) => {
    res.json(TASKS);
});

// 4. Create a new Task (Simulated)
app.post('/api/tasks', (req, res) => {
    const newTask = {
        id: TASKS.length + 1,
        title: req.body.title,
        reward: req.body.reward,
        status: "open"
    };
    TASKS.push(newTask);
    res.json(newTask);
});
// ... existing routes

// 5. Get Leaderboard
app.get('/api/leaderboard', (req, res) => {
    // Sort by XP (Highest to Lowest) before sending
    const sortedList = LEADERBOARD.sort((a, b) => b.xp - a.xp);
    
    // Re-assign ranks based on new order
    const rankedList = sortedList.map((user, index) => ({
        ...user,
        rank: index + 1
    }));

    res.json(rankedList);
});
// ... existing routes
// 6. Get Alpha Items
app.get('/api/alpha', (req, res) => {
    res.json(ALPHA_ITEMS);
});

// 7. Post New Alpha (Costs 50 XP)
app.post('/api/alpha', (req, res) => {
    const { title, desc, category, type } = req.body;
    const COST = 50;

    // 1. Check Balance
    if (USER_PROFILE.xp < COST) {
        return res.status(400).json({ 
            success: false, 
            message: "Insufficient XP. You need 50 XP to post." 
        });
    }

    // 2. Deduct XP
    USER_PROFILE.xp -= COST;

    // 3. Create Item
    const newItem = {
        id: ALPHA_ITEMS.length + 1,
        category,
        title,
        desc,
        tag: "Community",
        type,
        date: "Just now",
        verified: false
    };

    ALPHA_ITEMS.unshift(newItem); // Add to top

    res.json({ 
        success: true, 
        message: "Alpha posted! 50 XP staked.",
        newXP: USER_PROFILE.xp,
        item: newItem
    });
});


// 6. Submit a Task
app.post('/api/tasks/submit', (req, res) => {
    const { taskId, proof } = req.body;
    
    // Find the task
    const task = TASKS.find(t => t.id === taskId);
    
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    // Update Task Status
    task.status = "review"; // Change to 'review' or 'completed'
    
    // SIMULATION: Auto-verify and grant XP immediately for the demo
    USER_PROFILE.xp += task.reward;
    
    // Log it
    console.log(`Task ${taskId} submitted. Proof: ${proof}. XP Granted: ${task.reward}`);
    
    res.json({ 
        success: true, 
        newXP: USER_PROFILE.xp,
        message: `Task submitted! +${task.reward} XP added to your profile.`
    });
});

// Start the Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});