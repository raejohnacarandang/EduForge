/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BookOpen, 
  Layout, 
  FolderRoot, 
  User, 
  ChevronRight, 
  Plus, 
  Search, 
  MessageSquare,
  ArrowLeft,
  CheckCircle2,
  Trophy,
  Send,
  Zap,
  Star,
  BrainCircuit,
  Settings,
  LogOut
} from 'lucide-react';
import { Screen, Subject, Project, Message, UserStats } from './types';

// --- Mock Data ---
const SUBJECTS: Subject[] = [
  { id: 'math', title: 'Mathematics', icon: 'Calculator', color: '#3B82F6', progress: 65 },
  { id: 'english', title: 'English Lit', icon: 'Book', color: '#10B981', progress: 40 },
  { id: 'it', title: 'IT Basics', icon: 'Cpu', color: '#F59E0B', progress: 90 },
  { id: 'science', title: 'Science', icon: 'FlaskConical', color: '#EC4899', progress: 20 },
];

const PROJECTS: Project[] = [
  { 
    id: 'p1', 
    title: 'Personal Website', 
    difficulty: 'Beginner', 
    description: 'Learn to build your first portfolio site using HTML and CSS.',
    steps: ['Setup project structure', 'Design the layout', 'Write semantic HTML', 'Style with CSS', 'Deploy to web']
  },
  { 
    id: 'p2', 
    title: 'E-commerce UI', 
    difficulty: 'Intermediate', 
    description: 'Create a responsive shop interface with product grids and carts.',
    steps: ['Design product catalog', 'Implement cart logic', 'Handle checkout flow']
  },
  { 
    id: 'p3', 
    title: 'AI Chat Bot', 
    difficulty: 'Advanced', 
    description: 'Integrate deep learning models into a chat interface.',
    steps: ['Connect to API', 'Handle stream responses', 'Style chat bubbles']
  },
];

// --- Components ---

const BottomNav = ({ current, setScreen }: { current: Screen, setScreen: (s: Screen) => void }) => {
  const tabs = [
    { id: 'HOME', icon: Home, label: 'Home' },
    { id: 'LEARN', icon: BookOpen, label: 'Learn' },
    { id: 'PROJECTS', icon: FolderRoot, label: 'Projects' },
    { id: 'PORTFOLIO', icon: Layout, label: 'Portfolio' },
    { id: 'PROFILE', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-border px-6 py-4 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setScreen(tab.id as Screen)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            current === tab.id || (tab.id === 'HOME' && current === 'HOME') 
              ? 'text-primary' 
              : 'text-text-muted'
          }`}
        >
          <tab.icon size={24} strokeWidth={current === tab.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{tab.label}</span>
          {current === tab.id && (
            <motion.div 
              layoutId="nav-dot"
              className="w-1 h-1 rounded-full bg-primary mt-0.5"
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('LOGIN');
  const [user, setUser] = useState({ name: 'Jordan', email: 'jordan@eduforge.io' });
  const [stats, setStats] = useState<UserStats>({ xp: 1250, lessonsCompleted: 14, projectsCompleted: 3, streak: 5 });
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', text: "Hello! I'm your AI tutor. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleAddProject = (newProj: Project) => {
    setProjects([newProj, ...projects]);
    setScreen('PROJECTS');
    setToast('New project created!');
  };

  const handleProjectSubmit = (projectId: string) => {
    setProjects(projects.map(p => p.id === projectId ? { ...p, completed: true } : p));
    setStats(prev => ({ ...prev, xp: prev.xp + 500, projectsCompleted: prev.projectsCompleted + 1 }));
    setScreen('PROJECT_SUBMIT');
  };

  const renderScreen = () => {
    const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

    switch (screen) {
      case 'LOGIN': return <LoginScreen onLogin={() => setScreen('HOME')} />;
      case 'HOME': return <HomeScreen setScreen={setScreen} user={user} stats={stats} />;
      case 'LEARN': return <LearnListScreen setScreen={setScreen} />;
      case 'LEARN_DETAIL': return <LessonScreen setScreen={setScreen} setToast={setToast} />;
      case 'LEARN_QUIZ': return <QuizScreen setScreen={setScreen} />;
      case 'PROJECTS': return <ProjectListScreen setScreen={setScreen} projects={projects} setSelectedProjectId={setSelectedProjectId} />;
      case 'PROJECT_CREATE': return <ProjectCreateScreen onAdd={handleAddProject} onBack={() => setScreen('PROJECTS')} />;
      case 'PROJECT_DETAIL': return <ProjectDetailScreen setScreen={setScreen} project={activeProject} />;
      case 'PROJECT_SUBMIT': return <SubmissionScreen setScreen={setScreen} />;
      case 'PORTFOLIO': return <PortfolioScreen setScreen={setScreen} projects={projects} />;
      case 'AI_CHAT': return <ChatScreen messages={messages} setMessages={setMessages} inputValue={inputValue} setInputValue={setInputValue} setScreen={setScreen} />;
      case 'PROFILE': return <ProfileScreen stats={stats} user={user} setScreen={setScreen} />;
      default: return <HomeScreen setScreen={setScreen} user={user} stats={stats} />;
    }
  };

  return (
    <div className="mobile-container overflow-y-auto">
      <AnimatePresence mode="wait">
        {renderScreen()}
      </AnimatePresence>
      {toast && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-text-main text-white px-6 py-3 rounded-full shadow-2xl z-[100] text-sm font-medium flex items-center gap-2"
        >
          <Zap size={16} className="text-primary" />
          {toast}
        </motion.div>
      )}
      {screen !== 'LOGIN' && <BottomNav current={screen} setScreen={setScreen} />}
    </div>
  );
}

// --- Screens Components ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="flex flex-col p-8 h-screen justify-center gap-12"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-lg">
        <Zap className="text-white" size={40} />
      </div>
      <h1 className="text-3xl font-bold text-primary italic">EduForge</h1>
      <p className="text-text-muted text-center max-w-[200px]">Empower your learning journey with AI-driven paths.</p>
    </div>

    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-text-muted px-1">Email Address</label>
        <input type="email" placeholder="jordan@example.com" className="input-field" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-text-muted px-1">Password</label>
        <input type="password" placeholder="••••••••" className="input-field" />
      </div>
    </div>

    <div className="flex flex-col gap-3">
      <button onClick={onLogin} className="btn-primary w-full">Login</button>
      <button onClick={onLogin} className="text-text-muted text-sm font-medium hover:text-primary transition-colors py-2">Continue as Guest</button>
    </div>

    <footer className="mt-auto text-center text-xs text-text-muted">
      © 2026 EduForge. All rights reserved.
    </footer>
  </motion.div>
);

const HomeScreen = ({ setScreen, user, stats }: { setScreen: (s: Screen) => void, user: any, stats: UserStats }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }} 
    animate={{ opacity: 1, x: 0 }} 
    exit={{ opacity: 0, x: -20 }}
    className="p-6 safe-area-top safe-area-bottom space-y-8"
  >
    <header className="flex justify-between items-center">
      <div>
        <p className="text-text-muted font-medium">Good Morning,</p>
        <h2 className="text-2xl font-bold">{user.name} 👋</h2>
      </div>
      <button onClick={() => setScreen('AI_CHAT')} className="w-12 h-12 bg-bg-light rounded-full flex items-center justify-center text-primary relative">
        <MessageSquare size={24} />
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
      </button>
    </header>

    <div className="bg-primary rounded-3xl p-6 text-white shadow-lg space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-blue-100 text-sm">Active Streak</p>
          <div className="flex items-center gap-2">
            <Zap size={20} fill="white" />
            <span className="text-2xl font-bold">{stats.streak} Days</span>
          </div>
        </div>
        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
          <Trophy size={20} />
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span>XP Progress</span>
          <span>{stats.xp} / 2000 XP</span>
        </div>
        <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(stats.xp / 2000) * 100}%` }}
            className="bg-white h-full"
          />
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-lg font-bold">Quick Actions</h3>
      <div className="grid grid-cols-1 gap-4">
        <button onClick={() => setScreen('LEARN')} className="card flex items-center gap-4 text-left">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-primary">
            <BookOpen size={28} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold">Continue Learning</h4>
            <p className="text-xs text-text-muted">Pick up where you left off</p>
          </div>
          <ChevronRight size={20} className="text-text-muted" />
        </button>

        <button onClick={() => setScreen('PROJECTS')} className="card flex items-center gap-4 text-left">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
            <FolderRoot size={28} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold">Start Project</h4>
            <p className="text-xs text-text-muted">Apply your skills in real-world</p>
          </div>
          <ChevronRight size={20} className="text-text-muted" />
        </button>

        <button onClick={() => setScreen('PORTFOLIO')} className="card flex items-center gap-4 text-left">
          <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
            <Layout size={28} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold">View Portfolio</h4>
            <p className="text-xs text-text-muted">Manage your achievements</p>
          </div>
          <ChevronRight size={20} className="text-text-muted" />
        </button>
      </div>
    </div>
  </motion.div>
);

const LearnListScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }} 
    animate={{ opacity: 1, x: 0 }} 
    exit={{ opacity: 0, x: -20 }}
    className="p-6 safe-area-top safe-area-bottom space-y-6"
  >
    <div className="flex items-center gap-4">
      <button onClick={() => setScreen('HOME')} className="p-2 -ml-2 rounded-full hover:bg-bg-light transition-colors">
        <ArrowLeft size={24} />
      </button>
      <h2 className="text-2xl font-bold">Subjects</h2>
    </div>

    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
      <input type="text" placeholder="Search subjects..." className="input-field pl-12" />
    </div>

    <div className="grid grid-cols-2 gap-4">
      {SUBJECTS.map((sub) => (
        <button key={sub.id} onClick={() => setScreen('LEARN_DETAIL')} className="card flex flex-col items-center gap-4 py-8 text-center border-b-4" style={{ borderColor: sub.color }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: sub.color + '15', color: sub.color }}>
            {sub.id === 'math' && <CheckCircle2 size={32} />}
            {sub.id === 'english' && <BookOpen size={32} />}
            {sub.id === 'it' && <Zap size={32} />}
            {sub.id === 'science' && <BrainCircuit size={32} />}
          </div>
          <div className="space-y-1">
            <h4 className="font-bold">{sub.title}</h4>
            <p className="text-xs text-text-muted">{sub.progress}% Done</p>
          </div>
        </button>
      ))}
    </div>
  </motion.div>
);

const LessonScreen = ({ setScreen, setToast }: { setScreen: (s: Screen) => void, setToast: (s: string) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }}
    className="p-6 safe-area-top safe-area-bottom flex flex-col h-screen"
  >
    <div className="flex items-center justify-between mb-8">
      <button onClick={() => setScreen('LEARN')} className="p-2 -ml-2">
        <ArrowLeft size={24} />
      </button>
      <div className="text-center">
        <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest">Mathematics</p>
        <h3 className="font-bold">Calculus Basics</h3>
      </div>
      <button className="w-10 h-10 bg-bg-light rounded-full flex items-center justify-center">
        <Settings size={20} />
      </button>
    </div>

    <div className="flex-1 overflow-y-auto space-y-6">
      <div className="aspect-video bg-bg-light rounded-2xl flex items-center justify-center overflow-hidden border border-border">
        <Zap className="text-primary opacity-20" size={64} />
      </div>
      
      <div className="space-y-4">
        <h4 className="text-xl font-bold">Understanding Limits</h4>
        <p className="text-text-muted leading-relaxed">
          The concept of a limit is fundamental to all of calculus. Briefly, a limit is the value that a function "approaches" as the input approaches some value. 
        </p>
        <p className="text-text-muted leading-relaxed">
          Limits are used to define continuity, derivatives, and integrals. It's the logic of infinity captured in a simple notation.
        </p>

        <button 
          onClick={() => setToast('AI Thinking... explaining in simpler terms.')}
          className="flex items-center gap-2 text-primary font-bold text-sm bg-blue-50 px-4 py-2 rounded-full w-fit active:scale-95 transition-transform"
        >
          <BrainCircuit size={16} />
          Explain Simpler (AI)
        </button>
      </div>
    </div>

    <div className="flex gap-4 mt-8 pt-4 border-t border-border">
      <button className="flex-1 btn-secondary py-3">Previous</button>
      <button onClick={() => setScreen('LEARN_QUIZ')} className="flex-[2] btn-primary py-3">Next Step</button>
    </div>
  </motion.div>
);

const QuizScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const options = [
    { id: 1, text: "The center of the function" },
    { id: 2, text: "The value a function approaches" },
    { id: 3, text: "Always equal to infinity" },
    { id: 4, text: "The derivative of zero" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      className="p-6 safe-area-top safe-area-bottom flex flex-col h-screen"
    >
      <div className="w-full bg-bg-light h-1.5 rounded-full overflow-hidden mb-12">
        <motion.div 
          initial={{ width: '40%' }}
          animate={{ width: selectedId ? '100%' : '60%' }}
          className="bg-primary h-full"
        />
      </div>

      <div className="space-y-8 flex-1">
        <h2 className="text-2xl font-bold leading-tight">What is the best definition of a limit in calculus?</h2>
        
        <div className="space-y-4">
          {options.map((opt) => (
            <button 
              key={opt.id}
              onClick={() => setSelectedId(opt.id)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex justify-between items-center ${
                selectedId === opt.id 
                  ? 'border-primary bg-blue-50 ring-4 ring-primary/10' 
                  : 'border-border bg-white hover:border-primary/50'
              }`}
            >
              <span className="font-medium">{opt.text}</span>
              {selectedId === opt.id && <CheckCircle2 size={24} className="text-primary" />}
            </button>
          ))}
        </div>
      </div>

      {selectedId && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="pt-6">
          <div className={`p-4 rounded-2xl mb-4 flex items-center gap-3 ${selectedId === 2 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {selectedId === 2 ? <CheckCircle2 /> : <Zap />}
            <span className="font-bold">{selectedId === 2 ? 'Correct! Well done.' : 'Oops! Not quite right.'}</span>
          </div>
          <button onClick={() => setScreen('LEARN')} className="btn-primary w-full py-4">Continue to Results</button>
        </motion.div>
      )}
    </motion.div>
  );
};

const ProjectListScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }} 
    animate={{ opacity: 1, x: 0 }} 
    exit={{ opacity: 0, x: -20 }}
    className="p-6 safe-area-top safe-area-bottom space-y-6"
  >
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">Projects</h2>
      <button className="w-10 h-10 bg-bg-light rounded-full flex items-center justify-center text-primary">
        <Plus size={24} />
      </button>
    </div>

    <div className="space-y-4">
      {PROJECTS.map((proj) => (
        <button key={proj.id} onClick={() => setScreen('PROJECT_DETAIL')} className="card w-full text-left space-y-4">
          <div className="flex justify-between items-start">
            <h4 className="text-lg font-bold">{proj.title}</h4>
            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
              proj.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-700' : 
              proj.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
            }`}>
              {proj.difficulty}
            </span>
          </div>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-2">{proj.description}</p>
          <div className="flex items-center gap-2 text-xs font-semibold text-primary">
            <span>View Roadmap</span>
            <ChevronRight size={14} />
          </div>
        </button>
      ))}
    </div>
  </motion.div>
);

const ProjectDetailScreen = ({ setScreen, project }: { setScreen: (s: Screen) => void, project: Project }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-6 safe-area-top safe-area-bottom flex flex-col h-screen"
    >
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setScreen('PROJECTS')} className="p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Project Guide</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pr-2">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{project?.title}</h1>
          <p className="text-text-muted leading-relaxed">{project?.description}</p>
        </div>

        <div className="space-y-6 pb-20">
          <h3 className="font-bold border-b pb-2 flex items-center justify-between">
            Milestones
            <span className="text-[10px] text-primary">Step {activeStep + 1} of {project?.steps.length}</span>
          </h3>
          <div className="space-y-4">
            {project?.steps.map((step, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveStep(idx)}
                className="w-full flex gap-4 text-left group"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                    idx <= activeStep ? 'bg-primary border-primary text-white shadow-md' : 'bg-white border-border text-text-muted'
                  }`}>
                    {idx < activeStep ? <CheckCircle2 size={16} /> : idx + 1}
                  </div>
                  {idx !== project.steps.length - 1 && <div className={`w-0.5 flex-1 min-h-[40px] ${idx < activeStep ? 'bg-primary' : 'bg-border'}`} />}
                </div>
                <div className={`pb-8 pt-1 transition-all ${idx > activeStep ? 'opacity-40' : 'opacity-100'}`}>
                  <h4 className="font-bold group-hover:text-primary transition-colors">{step}</h4>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    {idx === 0 ? 'Start with the basic project backbone and setup.' : 
                     idx === project.steps.length - 1 ? 'Perform final testing and validation.' : 
                     'Develop primary component functionality.'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={() => setScreen('PROJECT_SUBMIT')} className="btn-primary w-full mt-4 py-4 shrink-0">Submit Project</button>
    </motion.div>
  );
};

const SubmissionScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  if (isSuccess) {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center p-8 h-screen text-center gap-6">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center scale-125 mb-4 shadow-xl shadow-emerald-500/20">
          <CheckCircle2 size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold">Project Submitted!</h2>
          <p className="text-text-muted">Your work has been added to your portfolio and will be reviewed shortly.</p>
        </div>
        <div className="bg-bg-light p-4 rounded-2xl w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="text-primary" />
            <span className="font-bold">+500 XP Earned</span>
          </div>
          <Star className="text-amber-500" fill="currentColor" />
        </div>
        <button onClick={() => setScreen('HOME')} className="btn-primary w-full mt-8">Back to Dashboard</button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 safe-area-top safe-area-bottom h-screen flex flex-col">
       <div className="flex items-center gap-4 mb-12">
        <button onClick={() => setScreen('PROJECT_DETAIL')} className="p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Final Review</h2>
      </div>

      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <label className="font-bold block">Source Code Link</label>
          <input type="text" placeholder="https://github.com/jordan/my-project" className="input-field" />
        </div>

        <div className="space-y-4">
          <label className="font-bold block">Final thoughts</label>
          <textarea rows={4} placeholder="Describe what was the most challenging part..." className="input-field resize-none" />
        </div>

        <div className="border-2 border-dashed border-border rounded-3xl p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-bg-light rounded-full flex items-center justify-center mx-auto text-text-muted">
            <Plus size={32} />
          </div>
          <div>
            <h4 className="font-bold">Screenshot / PDF</h4>
            <p className="text-xs text-text-muted">Drag and drop or tap to browse</p>
          </div>
        </div>
      </div>

      <button onClick={() => setIsSuccess(true)} className="btn-primary w-full py-4 mt-8">Confirm Submission</button>
    </motion.div>
  );
};

const PortfolioScreen = ({ setScreen, projects }: { setScreen: (s: Screen) => void, projects: Project[] }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 1.05 }} 
    animate={{ opacity: 1, scale: 1 }} 
    exit={{ opacity: 0, scale: 0.95 }}
    className="p-6 safe-area-top safe-area-bottom space-y-8"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold">Portfolio</h2>
      <button 
        onClick={() => alert('Portfolio link copied to clipboard!')}
        className="flex items-center gap-2 text-primary font-bold text-sm"
      >
        Share
        <Send size={16} />
      </button>
    </div>

    <div className="grid grid-cols-1 gap-6 pb-24">
      {projects.filter(p => p.completed).length === 0 && (
         <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-bg-light rounded-full flex items-center justify-center text-text-muted">
               <Star size={40} />
            </div>
            <div>
               <h4 className="font-bold text-lg">No projects yet</h4>
               <p className="text-sm text-text-muted">Complete a project to showcase it here.</p>
            </div>
            <button onClick={() => setScreen('PROJECTS')} className="btn-secondary py-2 text-sm">Browse Projects</button>
         </div>
      )}
      {projects.filter(p => p.completed).map((proj) => (
        <div key={proj.id} className="card p-0 overflow-hidden shadow-lg group">
          <div className="aspect-[16/10] bg-gradient-to-br from-primary to-primary-light p-8 flex items-center justify-center text-white relative">
             {proj.id.startsWith('p') ? <Layout size={64} strokeWidth={1} /> : <BookOpen size={64} strokeWidth={1} />}
             <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold">VERIFIED</div>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-lg font-bold">{proj.title}</h4>
              <CheckCircle2 size={20} className="text-emerald-500" />
            </div>
            <p className="text-sm text-text-muted">{proj.description}</p>
            <div className="flex gap-2">
              <span className="bg-bg-light px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-text-muted">React</span>
              <span className="bg-bg-light px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-text-muted">Tailwind</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const ChatScreen = ({ messages, setMessages, inputValue, setInputValue, setScreen }: { messages: Message[], setMessages: any, inputValue: string, setInputValue: any, setScreen: (s: Screen) => void }) => {
  const handleSend = () => {
    if (!inputValue.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: inputValue };
    setMessages([...messages, userMsg]);
    setInputValue('');
    
    setTimeout(() => {
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', text: "That's a great question! Based on your current module, I recommends reviewing the 'Limits' section first. Would you like me to explain it differently?" };
      setMessages((prev: Message[]) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col h-screen max-w-[430px] mx-auto bg-white safe-area-top">
      <div className="p-4 flex items-center gap-4 border-b border-border bg-white sticky top-0 z-10">
        <button onClick={() => setScreen('HOME')} className="p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <BrainCircuit size={20} />
          </div>
          <div>
            <h3 className="font-bold leading-none">Forge AI</h3>
            <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Online</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-br-none' 
                : 'bg-bg-light text-text-main rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 space-y-4 border-t border-border bg-white safe-area-bottom">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
          {['Explain lesson', 'Help with code', 'Quiz me'].map((chip) => (
            <button key={chip} onClick={() => setInputValue(chip)} className="whitespace-nowrap px-4 py-2 bg-bg-light border border-border rounded-full text-xs font-bold text-text-muted hover:border-primary transition-colors">
              {chip}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..." 
            className="input-field flex-1" 
          />
          <button onClick={handleSend} className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center active:scale-90 transition-transform">
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ProfileScreen = ({ stats, user, setScreen }: { stats: UserStats, user: any, setScreen: any }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 safe-area-top safe-area-bottom space-y-8">
    <div className="flex items-center gap-6">
       <div className="relative">
          <div className="w-24 h-24 bg-blue-100 rounded-3xl flex items-center justify-center border-4 border-white shadow-xl">
            <User size={48} className="text-primary" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white border-2 border-white shadow-lg">
            <Trophy size={16} />
          </div>
       </div>
       <div className="space-y-1">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-text-muted text-sm">{user.email}</p>
          <div className="flex items-center gap-2 text-xs font-bold text-primary bg-blue-50 px-3 py-1 rounded-full w-fit mt-2 uppercase tracking-tight">
            Advanced Learner
          </div>
       </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="card text-center py-6">
        <h4 className="text-2xl font-bold">{stats.lessonsCompleted}</h4>
        <p className="text-xs text-text-muted uppercase font-bold tracking-widest mt-1">Lessons Done</p>
      </div>
      <div className="card text-center py-6">
        <h4 className="text-2xl font-bold">{stats.projectsCompleted}</h4>
        <p className="text-xs text-text-muted uppercase font-bold tracking-widest mt-1">Projects</p>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-lg font-bold">Earned Badges</h3>
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-bg-light rounded-2xl flex items-center justify-center text-primary/40">
            <Star size={24} fill={i < 4 ? "currentColor" : "none"} className={i < 4 ? "text-amber-500" : ""} />
          </div>
        ))}
      </div>
    </div>

    <div className="space-y-2">
      <button className="w-full card flex items-center gap-4 text-left py-4 hover:border-primary/50 transition-colors">
        <div className="w-10 h-10 bg-bg-light rounded-xl flex items-center justify-center text-text-muted">
          <Settings size={20} />
        </div>
        <span className="flex-1 font-bold">Preferences</span>
        <ChevronRight size={20} className="text-text-muted" />
      </button>
      <button onClick={() => setScreen('LOGIN')} className="w-full card flex items-center gap-4 text-left py-4 border-red-50 text-red-500">
        <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
          <LogOut size={20} />
        </div>
        <span className="flex-1 font-bold">Log Out</span>
      </button>
    </div>
  </motion.div>
);
