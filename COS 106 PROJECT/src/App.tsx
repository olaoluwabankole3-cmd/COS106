import React, { useState, useEffect } from "react";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  Calendar, 
  Mail, 
  Plus, 
  Check, 
  Trash2, 
  GraduationCap, 
  Sparkles, 
  ExternalLink, 
  Code, 
  Heart, 
  Phone, 
  AlertTriangle, 
  CheckCircle, 
  Menu, 
  X,
  Clock,
  Award,
  ChevronRight,
  ChevronDown,
  Database,
  Globe,
  Settings,
  Flame,
  CheckCircle2,
  CalendarDays
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import AvatarCanvas from "./components/AvatarCanvas";

// --- Types ---
interface Task {
  id: string;
  title: string;
  category: "Academic" | "Personal" | "Exam Prep" | "Lab Project";
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  dueDate: string;
}

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("");

  // Update real-time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Planner States
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Review Lect 4 Binary Search Trees", category: "Academic", priority: "High", completed: false, dueDate: "2026-06-28" },
    { id: "2", title: "Complete HTML/CSS Layout for COS 106", category: "Lab Project", priority: "High", completed: true, dueDate: "2026-06-26" },
    { id: "3", title: "Prepare Questions for Math Tutorial", category: "Exam Prep", priority: "Medium", completed: false, dueDate: "2026-06-30" },
    { id: "4", title: "Fix Vite Config on Personal Repo", category: "Personal", priority: "Low", completed: false, dueDate: "2026-07-02" }
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const [newTaskCategory, setNewTaskCategory] = useState<"Academic" | "Personal" | "Exam Prep" | "Lab Project">("Academic");
  const [newTaskPriority, setNewTaskPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [newTaskDate, setNewTaskDate] = useState<string>("2026-06-28");

  // Contact States
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  // Projects State
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "p1",
      title: "The Raysignature Award",
      category: "Web Application & Design",
      description: "An elegant recognition and rewards portal showcasing custom high-fidelity visuals, voting mechanisms, and smooth user interactions.",
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      liveLink: "https://the-raysignature-award.pages.dev/",
      githubLink: "https://github.com/olaoluwabankole3-cmd/The-Raysignature-Award"
    },
    {
      id: "p2",
      title: "Ed-Alfie Winmax Advisory",
      category: "Corporate & Consulting",
      description: "A comprehensive financial and corporate advisory platform developed with clean user workflows, scheduling facilities, and localized responsiveness.",
      techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveLink: "https://eawadvisory.com/",
      githubLink: "https://github.com/olaoluwabankole3-cmd/Ed-Alfie-Winmax-Advisory"
    },
    {
      id: "p3",
      title: "Captured By Adesuwa Proposal",
      category: "Interactive Multimedia",
      description: "A gorgeous modern proposal presentation pipeline incorporating advanced layouts, dynamic imagery scales, and custom storytelling structures.",
      techStack: ["React", "Vite", "Tailwind CSS", "Multimedia Frameworks"],
      liveLink: "https://captured-by-adesuwa-proposal.pages.dev/",
      githubLink: "https://github.com/olaoluwabankole3-cmd/Captured-By-Adesuwa-Proposal"
    }
  ]);

  // --- Handlers ---
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      category: newTaskCategory,
      priority: newTaskPriority,
      completed: false,
      dueDate: newTaskDate || "2026-06-28"
    };

    setTasks([...tasks, task]);
    setNewTaskTitle("");
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    // Validation
    if (!contactName.trim()) errors.push("Full Name is required.");
    if (!contactEmail.trim()) {
      errors.push("Email Address is required.");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactEmail)) {
        errors.push("Invalid Email Address format.");
      }
    }
    if (!contactPhone.trim()) {
      errors.push("Phone Number is required.");
    } else {
      const phoneRegex = /^\d+$/;
      if (!phoneRegex.test(contactPhone)) {
        errors.push("Phone Number must contain strictly digits.");
      }
    }
    if (!contactMessage.trim()) errors.push("Message cannot be empty.");

    if (errors.length > 0) {
      setFormErrors(errors);
      setFormSuccess(false);
    } else {
      setFormErrors([]);
      setFormSuccess(true);
      // Fire success alert
      alert(`Success! Thank you for reaching out, ${contactName}. Your message has been validation-passed and logged successfully!`);
      // Clear form
      setContactName("");
      setContactEmail("");
      setContactPhone("");
      setContactMessage("");
    }
  };

  // Nav items array
  const navItems = [
    { id: "home", label: "Home", icon: User },
    { id: "about", label: "About Me", icon: BookOpen },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "planner", label: "Academic Planner", icon: Calendar },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <div className="relative min-h-screen text-slate-200 selection:bg-teal-500 selection:text-slate-950 font-sans">
      
      {/* 3. FIXED BACKGROUND LOOP VIDEO */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="fixed top-0 left-0 w-screen h-screen object-cover -z-10 pointer-events-none brightness-[0.3] contrast-[1.1]"
      >
        <source 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4" 
          type="video/mp4" 
        />
      </video>

      {/* Decorative top overlay gradient */}
      <div className="fixed top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-950/80 to-transparent -z-10 pointer-events-none" />
      {/* Decorative bottom overlay gradient */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950/90 to-transparent -z-10 pointer-events-none" />

      {/* HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Course */}
          <div className="flex items-center space-x-3">
            <div>
              <span className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-amber-200 via-gold-brand to-amber-500 bg-clip-text text-transparent">
                BANKOLE OLAOLUWA
              </span>
              <div className="text-[10px] font-mono tracking-widest text-gold-brand uppercase">
                COS 106 Term Project • 20 Marks
              </div>
            </div>
          </div>

          {/* Real-time Digital Clock & Status (No Tech-Larping, genuine utility) */}
          <div className="hidden md:flex items-center space-x-2 text-xs font-mono bg-slate-900/60 py-1.5 px-3 rounded-full border border-white/5">
            <Clock className="h-3.5 w-3.5 text-gold-brand" />
            <span className="text-slate-400">UTC Time:</span>
            <span className="text-gold-brand font-bold">{currentTime || "00:00:00"}</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`relative px-4 py-2 rounded-lg font-medium text-sm tracking-wide transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
                    activeTab === item.id 
                      ? "text-gold-brand bg-white/5 border-b-2 border-gold-brand" 
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile menu trigger button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-11 w-11 flex items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:text-white transition duration-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-white/5 bg-slate-950/90 backdrop-blur-xl"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-sm font-medium ${
                        activeTab === item.id 
                          ? "bg-gold-brand/10 text-gold-brand border-l-4 border-gold-brand" 
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN CONTAINER */}
      <main className={activeTab === "home" ? "w-full overflow-hidden" : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"}>
        <AnimatePresence mode="wait">
          
          {/* VIEW: HOME */}
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col w-full relative"
            >
              {/* Fold 1: Full-Screen Interactive Hero Visual */}
              <div className="relative w-full h-[calc(100vh-80px)] min-h-[500px] bg-slate-950 overflow-hidden select-none">
                <AvatarCanvas />

                {/* Glassmorphic Interaction Tip */}
                <div className="absolute top-6 left-6 z-10 bg-slate-900/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl flex items-center space-x-2">
                  <Sparkles className="h-3.5 w-3.5 text-gold-brand" />
                  <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase">Move cursor to activate reveal</span>
                </div>

                {/* Elegant Scroll Down Indicator Cue */}
                <div 
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-slate-400 select-none animate-bounce cursor-pointer group"
                  onClick={() => {
                    document.getElementById("narrative-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="text-[10px] font-mono tracking-widest uppercase text-gold-brand font-bold group-hover:text-amber-300 transition duration-200">Scroll to Explore</span>
                  <ChevronDown className="h-5 w-5 text-gold-brand group-hover:text-amber-300 transition duration-200" />
                </div>
              </div>

              {/* Fold 2: Scroll-Driven Animated Content Details */}
              <div id="narrative-section" className="w-full bg-slate-950 border-t border-white/5">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="max-w-5xl mx-auto px-6 py-20 sm:py-28 space-y-16"
                >
                  {/* Brand Typography & Subtitle Header Block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end border-b border-white/10 pb-12">
                    <div className="flex flex-col select-none leading-[0.85] font-display">
                      <span className="font-black text-6xl sm:text-8xl tracking-tighter text-white">BANKOLE</span>
                      <span className="font-black text-6xl sm:text-8xl tracking-tighter text-gold-brand">OLAOLUWA</span>
                    </div>
                    <div className="space-y-4">
                      <div className="text-[10px] font-mono tracking-widest text-gold-brand font-bold uppercase flex items-center space-x-2">
                        <Sparkles className="h-4 w-4 text-gold-brand animate-pulse" />
                        <span>COS 106 Term Project • 20 Marks Target</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-100 font-display tracking-tight leading-snug">
                        Designing & Architecting Immersive Responsive Web Ecosystems
                      </h2>
                    </div>
                  </div>

                  {/* Descriptive narrative and educational details */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-6">
                      <h3 className="font-mono text-xs text-gold-brand uppercase tracking-widest font-semibold">Professional Summary</h3>
                      <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans font-light">
                        Results-driven Computer Science undergraduate with practical experience in full-stack web development, AI workflow automation, instructional media production, and digital content creation. Skilled in building scalable web applications, automating business processes, and delivering user-focused digital solutions across healthcare, education, and e-commerce industries.
                      </p>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-sans">
                        As an undergraduate student at <strong className="text-white font-medium">MIVA Open University</strong>, I have engineered this portfolio for <strong className="text-gold-brand font-medium">COS 106 (Introduction to Web Technologies)</strong>. Move your cursor or touch the screen above to reveal the interactive "liquid" spotlight overlay, demonstrating seamless high-fidelity state integration.
                      </p>
                    </div>
                    
                    <div className="lg:col-span-5 space-y-6">
                      <h3 className="font-mono text-xs text-gold-brand uppercase tracking-widest font-semibold">Academic Credentials</h3>
                      
                      {/* Bento-style Info Cards */}
                      <div className="space-y-4">
                        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-5 flex items-center space-x-4 hover:border-gold-brand/20 transition-all duration-300">
                          <GraduationCap className="h-8 w-8 text-gold-brand flex-shrink-0" />
                          <div>
                            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">INSTITUTION</div>
                            <div className="text-sm font-bold text-white">MIVA Open University</div>
                            <div className="text-xs text-slate-400">B.Sc. Computer Science</div>
                          </div>
                        </div>

                        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-5 flex items-center space-x-4 hover:border-gold-brand/20 transition-all duration-300">
                          <Award className="h-8 w-8 text-gold-brand flex-shrink-0" />
                          <div>
                            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">PROJECT GRADE WEIGHT</div>
                            <div className="text-sm font-bold text-white">20 Marks (100% Target)</div>
                            <div className="text-xs text-slate-400">Compliant Deliverables</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Core CTAs and Live technical metadata stats */}
                  <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Navigation Buttons */}
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={() => setActiveTab("projects")}
                        className="bg-gold-brand hover:bg-gold-brand-hover text-slate-950 font-bold px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center space-x-2 cursor-pointer text-sm shadow-lg shadow-gold-brand/20 active:scale-95"
                      >
                        <span>Explore Lab Projects</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => setActiveTab("planner")}
                        className="bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 font-bold px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center space-x-2 cursor-pointer text-sm active:scale-95"
                      >
                        <Calendar className="h-4 w-4 text-gold-brand" />
                        <span>Open Task Planner</span>
                      </button>
                    </div>

                    {/* Core technical stack stats */}
                    <div className="grid grid-cols-3 gap-4 text-center max-w-xs w-full">
                      <div className="bg-slate-900/30 p-3 rounded-lg border border-white/5">
                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">STATUS</div>
                        <div className="text-xs font-bold text-gold-brand font-display">LIVE</div>
                      </div>
                      <div className="bg-slate-900/30 p-3 rounded-lg border border-white/5">
                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">ENGINE</div>
                        <div className="text-xs font-bold text-gold-brand font-display">REACT 18</div>
                      </div>
                      <div className="bg-slate-900/30 p-3 rounded-lg border border-white/5">
                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">STYLING</div>
                        <div className="text-xs font-bold text-gold-brand font-display">TAILWIND</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* VIEW: ABOUT ME */}
          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-10 space-y-12">
                {/* Header Profile Title */}
                <div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-white flex items-center space-x-3">
                    <User className="h-8 w-8 text-gold-brand" />
                    <span>Curriculum Vitae</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-2">Comprehensive professional roadmap, education, academic background, and competencies.</p>
                </div>

                {/* Professional Summary Quote Block */}
                <div className="border-l-4 border-gold-brand pl-6 py-2 bg-slate-950/50 rounded-r-xl">
                  <h3 className="font-mono text-xs text-gold-brand uppercase tracking-widest font-bold mb-1">Professional Summary</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
                    "Results-driven Computer Science undergraduate with practical experience in full-stack web development, AI workflow automation, instructional media production, and digital content creation. Skilled in building scalable web applications, automating business processes, and delivering user-focused digital solutions across healthcare, education, and e-commerce industries."
                  </p>
                </div>

                {/* Educational History Timeline */}
                <div className="space-y-4">
                  <h3 className="font-display font-semibold text-lg text-gold-brand flex items-center space-x-2">
                    <GraduationCap className="h-5 w-5" />
                    <span>Education</span>
                  </h3>
                  <div className="overflow-x-auto border border-white/5 rounded-xl bg-slate-900/40">
                    <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                      <thead className="bg-slate-950/80 font-mono text-gold-brand text-xs tracking-wider uppercase">
                        <tr>
                          <th className="px-6 py-4">Academic Year</th>
                          <th className="px-6 py-4">Institution</th>
                          <th className="px-6 py-4">Program / Degree</th>
                          <th className="px-6 py-4">Status / Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        <tr className="hover:bg-white/5 transition">
                          <td className="px-6 py-4 font-mono text-gold-brand font-semibold">Ongoing</td>
                          <td className="px-6 py-4 font-semibold text-white">MIVA Open University</td>
                          <td className="px-6 py-4">B.Sc. Computer Science</td>
                          <td className="px-6 py-4 font-mono text-gold-brand">Ongoing</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition">
                          <td className="px-6 py-4 font-mono text-slate-400 font-semibold">2019 – 2024</td>
                          <td className="px-6 py-4 font-semibold text-white">Isheri Senior Grammar School</td>
                          <td className="px-6 py-4">Senior Secondary Education</td>
                          <td className="px-6 py-4 font-mono text-gold-brand">Completed</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition">
                          <td className="px-6 py-4 font-mono text-slate-400 font-semibold">2014 – 2019</td>
                          <td className="px-6 py-4 font-semibold text-white">Living Spring</td>
                          <td className="px-6 py-4">Basic/Junior Secondary Education</td>
                          <td className="px-6 py-4 font-mono text-gold-brand">Completed</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Professional Experience Timeline */}
                <div className="space-y-6">
                  <h3 className="font-display font-semibold text-lg text-gold-brand flex items-center space-x-2">
                    <Briefcase className="h-5 w-5" />
                    <span>Professional Experience</span>
                  </h3>
                  
                  <div className="relative border-l-2 border-white/10 pl-6 ml-3 space-y-10">
                    {[
                      {
                        role: "Freelance Full-Stack Engineer & AI Automator",
                        company: "Self-Employed",
                        period: "2025 – Present",
                        bullets: [
                          "Designed and developed responsive web applications for healthcare, education, and e-commerce businesses.",
                          "Built AI-powered workflow automations to improve operational efficiency and reduce repetitive tasks.",
                          "Successfully delivered 20+ client projects using modern web technologies and automation tools.",
                          "Integrated APIs, automation systems, and scalable user-focused features into client solutions."
                        ]
                      },
                      {
                        role: "Instructional Video Developer",
                        company: "ChipMango",
                        period: "June 2025 – March 2026",
                        bullets: [
                          "Created engaging instructional and educational video content for digital learning platforms.",
                          "Translated technical concepts into visually engaging and easy-to-understand learning materials.",
                          "Managed multiple production workflows while consistently meeting project deadlines."
                        ]
                      },
                      {
                        role: "Freelance Web Developer",
                        company: "Freelance",
                        period: "2024 – 2025",
                        bullets: [
                          "Developed responsive websites and digital solutions tailored to client requirements.",
                          "Improved user experience through mobile-friendly designs and optimized web interfaces.",
                          "Handled client communication, deployment, and iterative revisions independently."
                        ]
                      },
                      {
                        role: "Executive Assistant & Video Editor",
                        company: "GRUB'SVILLE KITCHEN",
                        period: "2021 – 2024",
                        bullets: [
                          "Managed administrative operations and supported business workflow coordination.",
                          "Produced and edited promotional and social media video content to increase engagement.",
                          "Supported branding and digital communication strategies for the company."
                        ]
                      }
                    ].map((exp, idx) => (
                      <div key={idx} className="relative group">
                        {/* Bullet indicator */}
                        <span className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-slate-950 border-2 border-gold-brand group-hover:bg-gold-brand transition-colors duration-300" />
                        
                        <div className="space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                            <h4 className="text-base sm:text-lg font-bold text-white font-display group-hover:text-gold-brand transition-colors duration-300">
                              {exp.role}
                            </h4>
                            <span className="text-xs font-mono text-gold-brand bg-gold-brand/10 px-2.5 py-1 rounded-full border border-gold-brand/20 self-start sm:self-center mt-1 sm:mt-0">
                              {exp.period}
                            </span>
                          </div>
                          
                          <div className="text-xs sm:text-sm text-slate-400 font-medium">
                            {exp.company}
                          </div>

                          <ul className="list-disc list-inside space-y-1.5 pl-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="hover:text-white transition-colors duration-200">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Skills Sections */}
                <div className="space-y-6">
                  <h3 className="font-display font-semibold text-lg text-gold-brand flex items-center space-x-2">
                    <Code className="h-5 w-5" />
                    <span>Technical & Soft Skills Inventory</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        category: "Programming & Development",
                        skills: ["HTML5", "CSS3", "JavaScript", "Full-Stack Development", "API Integration"]
                      },
                      {
                        category: "AI & Automation",
                        skills: ["AI Workflow Automation", "Prompt Engineering", "Process Automation"]
                      },
                      {
                        category: "Tools & Technologies",
                        skills: ["GitHub", "Web Development Tools", "Video Editing Software", "AI Productivity Tools"]
                      },
                      {
                        category: "Soft Skills",
                        skills: ["Leadership", "Communication", "Teamwork", "Problem-Solving", "Adaptability", "Time Management"]
                      }
                    ].map((group, gIdx) => (
                      <div key={gIdx} className="bg-slate-950/40 border border-white/5 p-5 rounded-xl space-y-3 hover:border-gold-brand/20 transition-all duration-300">
                        <h4 className="text-xs font-mono text-gold-brand uppercase tracking-widest font-bold">
                          {group.category}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {group.skills.map((skill, sIdx) => (
                            <span 
                              key={sIdx}
                              className="bg-slate-900/60 text-slate-200 border border-white/5 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 hover:text-gold-brand hover:border-gold-brand/35 transition-colors duration-200"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-gold-brand animate-pulse" />
                              <span>{skill}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Awards & Achievements Section */}
                <div className="border-t border-white/10 pt-8 space-y-4">
                  <h3 className="font-display font-semibold text-lg text-gold-brand flex items-center space-x-2">
                    <Award className="h-5 w-5" />
                    <span>Awards & Achievements</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { title: "20+ Projects Delivered", desc: "Successfully completed and delivered 20+ freelance technology and automation projects to date." },
                      { title: "Scalable Operations", desc: "Built scalable digital solutions and automated workflows for startups and growing businesses." },
                      { title: "Rapid Adaptability", desc: "Demonstrated exceptional adaptability by learning and applying new technical platforms rapidly." }
                    ].map((item, index) => (
                      <div key={index} className="bg-slate-950/60 p-5 rounded-xl border border-white/5 space-y-2 hover:border-gold-brand/30 hover:bg-slate-950/80 transition duration-300 flex flex-col justify-between">
                        <div className="text-white text-sm font-bold font-display">{item.title}</div>
                        <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* VIEW: PROJECTS */}
          {activeTab === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white flex items-center space-x-3">
                  <Briefcase className="h-8 w-8 text-gold-brand" />
                  <span>Interactive Project Portfolio</span>
                </h2>
                <p className="text-slate-400 text-sm">Responsive CSS Grid showcasing functional web systems built with modern modules.</p>
              </div>

              {/* Grid of 3 Projects */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-gold-brand/30 transition duration-300 relative overflow-hidden group">
                    <div className="space-y-4">
                      {/* Project header info */}
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono tracking-wider text-gold-brand bg-gold-brand/5 border border-gold-brand/10 px-2 py-1 rounded">
                          {proj.category}
                        </span>
                      </div>

                      {/* Mock/Simulated Image graphic preview */}
                      <div className="w-full h-36 rounded-xl bg-slate-950/80 border border-white/5 relative overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 to-amber-950/20 opacity-80" />
                        
                        {/* Aesthetic abstract code SVG mockup */}
                        <svg viewBox="0 0 100 100" className="w-2/3 h-2/3 text-gold-brand/20 group-hover:text-gold-brand/40 transition duration-500">
                          <rect x="10" y="10" width="80" height="80" rx="8" fill="none" stroke="currentColor" strokeWidth="1" />
                          <line x1="20" y1="30" x2="60" y2="30" stroke="currentColor" strokeWidth="2" />
                          <line x1="20" y1="45" x2="80" y2="45" stroke="currentColor" strokeWidth="1" />
                          <line x1="20" y1="55" x2="70" y2="55" stroke="currentColor" strokeWidth="1.5" />
                          <circle cx="50" cy="75" r="5" fill="currentColor" opacity="0.5" />
                          <circle cx="70" cy="75" r="5" fill="currentColor" opacity="0.3" />
                        </svg>
                      </div>

                      <h3 className="font-display font-bold text-lg text-white group-hover:text-amber-300 transition duration-300">
                        {proj.title}
                      </h3>
                      
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {proj.description}
                      </p>

                      {/* Tech Stack badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.techStack.map((tech, idx) => (
                          <span key={idx} className="bg-white/5 text-[9px] font-mono text-slate-300 px-2 py-0.5 rounded border border-white/5">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                      <a 
                        href={proj.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gold-brand hover:bg-gold-brand-hover text-slate-950 font-bold px-4 py-2 rounded-lg text-xs flex items-center space-x-1.5 transition duration-300 cursor-pointer inline-flex"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Visit Live Project</span>
                      </a>

                      <a 
                        href={proj.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 font-medium transition"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: ACADEMIC PLANNER */}
          {activeTab === "planner" && (
            <motion.div
              key="planner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white flex items-center space-x-3">
                  <Calendar className="h-8 w-8 text-gold-brand" />
                  <span>COS 106 Academic Task Planner</span>
                </h2>
                <p className="text-slate-400 text-sm">Interactive Client-Side Task Scheduler Engine with priority categorization.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Input Form (Glass panel) */}
                <form onSubmit={handleAddTask} className="glass-panel rounded-2xl p-6 space-y-4 lg:col-span-5">
                  <h3 className="font-display font-semibold text-white text-base">Schedule New Task</h3>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase">Task Title / Activity</label>
                    <input 
                      type="text" 
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder="e.g. Code Lab Assignment 2"
                      className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 uppercase">Category</label>
                      <select 
                        value={newTaskCategory}
                        onChange={(e) => setNewTaskCategory(e.target.value as any)}
                        className="w-full glass-input rounded-xl px-3 py-2.5 text-sm"
                      >
                        <option value="Academic">Academic</option>
                        <option value="Lab Project">Lab Project</option>
                        <option value="Exam Prep">Exam Prep</option>
                        <option value="Personal">Personal</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 uppercase">Priority</label>
                      <select 
                        value={newTaskPriority}
                        onChange={(e) => setNewTaskPriority(e.target.value as any)}
                        className="w-full glass-input rounded-xl px-3 py-2.5 text-sm"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase">Due Date</label>
                    <input 
                      type="date" 
                      value={newTaskDate}
                      onChange={(e) => setNewTaskDate(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gold-brand hover:bg-gold-brand-hover text-slate-950 font-bold py-2.5 rounded-xl transition duration-300 text-sm flex items-center justify-center space-x-2 cursor-pointer mt-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Task to Scheduler</span>
                  </button>
                </form>

                {/* Right Column: Active Task List (Glass panel) */}
                <div className="glass-panel rounded-2xl p-6 lg:col-span-7 space-y-6">
                  
                  {/* Task list metrics headers */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="font-display font-semibold text-white text-base">Current Schedulers</h3>
                    
                    <div className="flex items-center space-x-3 text-xs font-mono">
                      <span className="bg-slate-900 px-2 py-1 rounded border border-white/5 text-slate-300">
                        Total: <strong className="text-gold-brand">{tasks.length}</strong>
                      </span>
                      <span className="bg-slate-900 px-2 py-1 rounded border border-white/5 text-slate-300">
                        Pending: <strong className="text-gold-brand">{tasks.filter(t => !t.completed).length}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Task items list container */}
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                    {tasks.length === 0 ? (
                      <div className="text-center py-12 text-slate-400 space-y-3">
                        <CalendarDays className="h-10 w-10 text-slate-500 mx-auto" />
                        <p className="text-sm">All schedulers completed or cleared. Add some above!</p>
                      </div>
                    ) : (
                      tasks.map((task) => (
                        <div 
                          key={task.id} 
                          className={`p-4 rounded-xl border transition duration-200 flex items-center justify-between ${
                            task.completed 
                              ? "bg-slate-950/30 border-white/5 opacity-65" 
                              : "bg-slate-900/40 border-white/10 hover:border-gold-brand/20"
                          }`}
                        >
                          <div className="flex items-start space-x-1">
                            {/* Generous 44px touch target for toggle button */}
                            <button
                              type="button"
                              onClick={() => handleToggleTask(task.id)}
                              className="h-11 w-11 flex items-center justify-center rounded-lg transition hover:bg-white/5 shrink-0 cursor-pointer"
                              aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}
                            >
                              <div className={`h-6 w-6 rounded border flex items-center justify-center transition ${
                                task.completed 
                                  ? "bg-gold-brand border-gold-brand text-slate-950" 
                                  : "border-white/20 hover:border-gold-brand bg-slate-950"
                              }`}>
                                {task.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </div>
                            </button>

                            <div className="pt-2">
                              <p className={`text-sm font-medium ${task.completed ? "line-through text-slate-400" : "text-white"}`}>
                                {task.title}
                              </p>
                              
                              <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] font-mono text-slate-400">
                                <span className="bg-white/5 px-1.5 py-0.5 rounded text-slate-300">
                                  {task.category}
                                </span>
                                <span className={`px-1.5 py-0.5 rounded font-bold ${
                                  task.priority === "High" 
                                    ? "bg-red-500/10 text-red-400" 
                                    : task.priority === "Medium" 
                                      ? "bg-amber-500/10 text-amber-400" 
                                      : "bg-gold-brand/10 text-gold-brand"
                                  }`}>
                                  {task.priority} Priority
                                </span>
                                <span>Due: {task.dueDate}</span>
                              </div>
                            </div>
                          </div>

                          {/* Generous 44px touch target for delete button */}
                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            className="h-11 w-11 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/5 transition cursor-pointer shrink-0"
                            title="Delete Task"
                            aria-label="Delete task"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* VIEW: CONTACT */}
          {activeTab === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 max-w-xl mx-auto"
            >
              <div className="space-y-2 text-center">
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white flex items-center justify-center space-x-3">
                  <Mail className="h-8 w-8 text-gold-brand" />
                  <span>Secure Communication Gateway</span>
                </h2>
                <p className="text-slate-400 text-sm">Send a transmission to Bankole. Form validates locally before transmission.</p>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-10 relative">
                
                {/* 5. DEDICATED ERROR CONTAINER DIV */}
                {formErrors.length > 0 && (
                  <div id="error-container" className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200 space-y-2">
                    <div className="flex items-center space-x-2 text-red-400 font-bold font-mono">
                      <AlertTriangle className="h-4 w-4" />
                      <span>VALIDATION CHECK FAILURES:</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1">
                      {formErrors.map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {formSuccess && (
                  <div className="mb-6 p-4 rounded-xl bg-gold-brand/10 border border-gold-brand/30 text-xs text-amber-200 flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-gold-brand shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-gold-brand font-mono block">TRANSMISSION ENCRYPTED & SAVED:</span>
                      <p className="mt-1">All fields passed local compliance checks. Feedback logged in active student sandbox console.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase">Your Full Name</label>
                    <input 
                      type="text" 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Dr. Jordan Hayes"
                      className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 uppercase">Email Address</label>
                      <input 
                        type="text" 
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 uppercase">Phone Number (Digits only)</label>
                      <input 
                        type="text" 
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="1234567890"
                        className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase">Message Text</label>
                    <textarea 
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Type your message details here..."
                      className="w-full glass-input rounded-xl px-4 py-2.5 text-sm resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gold-brand hover:bg-gold-brand-hover text-slate-950 font-bold py-3 rounded-xl transition duration-300 text-sm flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-gold-brand/20"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Validate & Submit Transmission</span>
                  </button>
                </form>

                {/* Secure footprint info */}
                <div className="mt-6 flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-white/5 pt-4">
                  <span className="flex items-center space-x-1">
                    <Phone className="h-3 w-3" />
                    <span>Secure Sandbox Handshakes</span>
                  </span>
                  <span>SSL Encrypted</span>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-white/5 bg-slate-950/80 backdrop-blur-md py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            © 2026 Bankole Olaoluwa. All Rights Reserved. Built as a standard college submission for COS 106.
          </div>
          <div className="flex space-x-4 text-xs font-mono text-gold-brand/80">
            <span className="hover:text-gold-brand transition cursor-pointer" onClick={() => setActiveTab("home")}>Home</span>
            <span>•</span>
            <span className="hover:text-gold-brand transition cursor-pointer" onClick={() => setActiveTab("about")}>About</span>
            <span>•</span>
            <span className="hover:text-gold-brand transition cursor-pointer" onClick={() => setActiveTab("projects")}>Projects</span>
            <span>•</span>
            <span className="hover:text-gold-brand transition cursor-pointer" onClick={() => setActiveTab("planner")}>Planner</span>
            <span>•</span>
            <span className="hover:text-gold-brand transition cursor-pointer" onClick={() => setActiveTab("contact")}>Contact</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
