import { create } from "zustand";

// ---------- Chat Store ----------
export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
}

interface ChatState {
  open: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
  toggle: () => void;
  openChat: () => void;
  closeChat: () => void;
  addMessage: (msg: ChatMessage) => void;
  setTyping: (v: boolean) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  open: false,
  messages: [
    {
      id: "0",
      role: "bot",
      content: "Hi there! I'm your AI assistant. How can I help you build your website today?",
    },
  ],
  isTyping: false,
  toggle: () => set((s) => ({ open: !s.open })),
  openChat: () => set({ open: true }),
  closeChat: () => set({ open: false }),
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setTyping: (v) => set({ isTyping: v }),
  clearMessages: () =>
    set({
      messages: [
        {
          id: "0",
          role: "bot",
          content: "Hi there! I'm your AI assistant. How can I help you build your website today?",
        },
      ],
    }),
}));

// ---------- Builder Store ----------
export interface TemplateOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

export interface SectionItem {
  id: string;
  name: string;
  prompt: string;
  status: "pending" | "generating" | "done" | "error";
}

type BuilderStep = 1 | 2 | 3 | 4 | 5;

interface BuilderState {
  currentStep: BuilderStep;
  prompt: string;
  selectedTemplate: string | null;
  sections: SectionItem[];
  generatedCode: string | null;
  isGenerating: boolean;
  generationProgress: number;
  generationStatus: string;
  // Step navigation
  setStep: (step: BuilderStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  // Prompt
  setPrompt: (p: string) => void;
  // Template
  selectTemplate: (id: string) => void;
  // Sections
  updateSection: (id: string, updates: Partial<SectionItem>) => void;
  updateSectionPrompt: (id: string, newPrompt: string) => void;
  // Generation
  setGenerating: (v: boolean) => void;
  setGenerationProgress: (v: number) => void;
  setGenerationStatus: (s: string) => void;
  setGeneratedCode: (code: string | null) => void;
  reset: () => void;
}

const defaultSections: SectionItem[] = [
  { id: "hero", name: "Hero Section", prompt: "Create a hero section", status: "pending" },
  { id: "features", name: "Features Section", prompt: "Create features section", status: "pending" },
  { id: "about", name: "About Section", prompt: "Create about section", status: "pending" },
  { id: "testimonials", name: "Testimonials", prompt: "Add testimonials section", status: "pending" },
  { id: "cta", name: "Call to Action", prompt: "Add CTA section", status: "pending" },
  { id: "footer", name: "Footer", prompt: "Create footer", status: "pending" },
];

export const useBuilderStore = create<BuilderState>((set) => ({
  currentStep: 1,
  prompt: "",
  selectedTemplate: null,
  sections: defaultSections,
  generatedCode: null,
  isGenerating: false,
  generationProgress: 0,
  generationStatus: "Initializing...",
  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((s) => ({ currentStep: Math.min(5, s.currentStep + 1) as BuilderStep })),
  prevStep: () => set((s) => ({ currentStep: Math.max(1, s.currentStep - 1) as BuilderStep })),
  setPrompt: (p) => set({ prompt: p }),
  selectTemplate: (id) => set({ selectedTemplate: id }),
  updateSection: (id, updates) =>
    set((s) => ({
      sections: s.sections.map((sec) => (sec.id === id ? { ...sec, ...updates } : sec)),
    })),
  updateSectionPrompt: (id, newPrompt) =>
    set((s) => ({
      sections: s.sections.map((sec) => (sec.id === id ? { ...sec, prompt: newPrompt } : sec)),
    })),
  setGenerating: (v) => set({ isGenerating: v }),
  setGenerationProgress: (v) => set({ generationProgress: v }),
  setGenerationStatus: (s) => set({ generationStatus: s }),
  setGeneratedCode: (code) => set({ generatedCode: code }),
  reset: () =>
    set({
      currentStep: 1,
      prompt: "",
      selectedTemplate: null,
      sections: defaultSections,
      generatedCode: null,
      isGenerating: false,
      generationProgress: 0,
      generationStatus: "Initializing...",
    }),
}));

// ---------- Website Analyzer Store ----------
export interface AnalyzerResult {
  loadTime: number;
  seoScore: number;
  aiReadiness: number;
  mobileScore: number;
  overall: number;
  recommendations: string[];
}

interface AnalyzerState {
  url: string;
  analyzing: boolean;
  result: AnalyzerResult | null;
  setUrl: (u: string) => void;
  setAnalyzing: (v: boolean) => void;
  setResult: (r: AnalyzerResult | null) => void;
  runAnalysis: () => void;
}

export const useAnalyzerStore = create<AnalyzerState>((set) => ({
  url: "",
  analyzing: false,
  result: null,
  setUrl: (u) => set({ url: u }),
  setAnalyzing: (v) => set({ analyzing: v }),
  setResult: (r) => set({ result: r }),
  runAnalysis: () => {
    set({ analyzing: true, result: null });
    // Simulate analysis with mock scores after 2 seconds
    setTimeout(() => {
      const loadTime = Math.round((3.2 + Math.random() * 4) * 10) / 10;
      const seoScore = Math.floor(60 + Math.random() * 35);
      const aiReadiness = Math.floor(50 + Math.random() * 45);
      const mobileScore = Math.floor(55 + Math.random() * 40);
      const overall = Math.floor(60 + Math.random() * 35);

      const reco: string[] = [];
      if (loadTime > 4) reco.push("Optimize large images (compress to WebP/AVIF) and implement lazy loading to cut load time.");
      if (loadTime > 3) reco.push("Enable browser caching and consider a CDN to serve assets faster to repeat visitors.");
      if (seoScore < 75) reco.push("Add descriptive meta titles, meta descriptions, and heading tags (H1/H2) to each page.");
      if (seoScore < 65) reco.push("Generate an XML sitemap and submit it to Google Search Console for better indexing.");
      if (mobileScore < 75) reco.push("Use responsive breakpoints (mobile-first) and test touch targets — buttons should be at least 48x48px.");
      if (mobileScore < 65) reco.push("Eliminate horizontal scroll on mobile by setting overflow-x: hidden and using relative widths.");
      if (aiReadiness < 70) reco.push("Add semantic HTML5 landmarks (<nav>, <main>, <article>) so AI scrapers understand your page structure.");
      if (aiReadiness < 60) reco.push("Include structured data (JSON-LD Schema.org markup) to boost AI and LLM comprehension.");
      if (reco.length === 0) reco.push("Great shape overall! Keep monitoring performance and update content regularly.");

      set({
        analyzing: false,
        result: {
          loadTime,
          seoScore,
          aiReadiness,
          mobileScore,
          overall,
          recommendations: reco,
        },
      });
    }, 2000);
  },
}));

// ---------- Dashboard Store ----------
export interface ProjectCard {
  id: string;
  title: string;
  status: "live" | "draft" | "building";
  lastEdited: string;
  thumbnail?: string;
}

interface DashboardState {
  projects: ProjectCard[];
  addProject: (project: ProjectCard) => void;
  removeProject: (id: string) => void;
  updateProjectStatus: (id: string, status: ProjectCard["status"]) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  projects: [],
  addProject: (project) => set((s) => ({ projects: [project, ...s.projects] })),
  removeProject: (id) => set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),
  updateProjectStatus: (id, status) =>
    set((s) => ({
      projects: s.projects.map((p) => (p.id === id ? { ...p, status } : p)),
    })),
}));
