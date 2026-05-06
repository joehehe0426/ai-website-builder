"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Sparkles,
  Layout,
  RefreshCw,
  Monitor,
  Tablet,
  Smartphone,
  ChevronRight,
  Play,
  FileText,
  Palette,
  Code2,
  Globe,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/shared/glass-card";
import { GradientButton } from "@/components/shared/gradient-button";
import { FadeInView } from "@/components/shared/fade-in-view";
import { useBuilderStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { TemplateOption, SectionItem } from "@/lib/store";

// ─── Templates ────────────────────────────────────
const templates: TemplateOption[] = [
  {
    id: "blank",
    name: "Blank Canvas",
    description: "Start from scratch with AI-generated everything",
    icon: "FileText",
    category: "General",
  },
  {
    id: "saas",
    name: "SaaS Landing",
    description: "Perfect for software products with feature sections",
    icon: "Layout",
    category: "SaaS",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    description: "Online store with product catalog and cart",
    icon: "Globe",
    category: "E-commerce",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Creative showcase for artists and designers",
    icon: "Palette",
    category: "Portfolio",
  },
  {
    id: "leadgen",
    name: "Lead Gen",
    description: "High-converting landing page with forms",
    icon: "Code2",
    category: "Marketing",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Content-focused layout with article grid",
    icon: "FileText",
    category: "Content",
  },
];

const templateIcons: Record<string, React.ElementType> = {
  FileText,
  Layout,
  Globe,
  Palette,
  Code2,
};

// ─── Generation Status Messages ────────────────────
const generationMessages = [
  "Analyzing your requirements...",
  "Designing layout structure...",
  "Generating HTML/CSS components...",
  "Optimizing for responsiveness...",
  "Adding animations and interactions...",
  "Finalizing deployment package...",
];

// ─── Section Editor ───────────────────────────────
function SectionEditor({
  section,
  onUpdatePrompt,
}: {
  section: SectionItem;
  onUpdatePrompt: (id: string, prompt: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [localPrompt, setLocalPrompt] = useState(section.prompt);

  return (
    <GlassCard className="p-5" hover={false}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-white text-sm">{section.name}</h4>
            <Badge
              className={cn(
                "text-[10px] px-1.5 py-0",
                section.status === "done" &&
                  "bg-green-500/10 text-green-400 border-green-500/20",
                section.status === "generating" &&
                  "bg-blue-500/10 text-blue-400 border-blue-500/20",
                section.status === "pending" &&
                  "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
              )}
            >
              {section.status === "done"
                ? "Done"
                : section.status === "generating"
                ? "Generating..."
                : "Pending"}
            </Badge>
          </div>

          {editing ? (
            <div className="flex gap-2 mt-2">
              <Input
                value={localPrompt}
                onChange={(e) => setLocalPrompt(e.target.value)}
                className="flex-1 bg-white/5 border-white/10 text-white text-sm h-9 rounded-lg"
                autoFocus
              />
              <Button
                size="sm"
                onClick={() => {
                  onUpdatePrompt(section.id, localPrompt);
                  setEditing(false);
                }}
                className="h-9 gradient-cyan text-white"
              >
                <Check className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <p className="text-sm text-zinc-500 truncate">{section.prompt}</p>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setEditing(!editing)}
          className="text-zinc-400 hover:text-white shrink-0"
        >
          <RefreshCw className="h-3.5 w-3.5 mr-1" />
          Reprompt
        </Button>
      </div>
    </GlassCard>
  );
}

// ─── Step Indicator ───────────────────────────────
const steps = [
  { num: 1, label: "Prompt", icon: Sparkles },
  { num: 2, label: "Template", icon: Layout },
  { num: 3, label: "Generate", icon: Loader2 },
  { num: 4, label: "Refine", icon: RefreshCw },
  { num: 5, label: "Preview", icon: Monitor },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => (
        <div key={step.num} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                step.num < current && "gradient-cyan text-white",
                step.num === current && "gradient-cyan text-white ring-2 ring-cyan-400/50 ring-offset-2 ring-offset-[#0A0A0A]",
                step.num > current && "bg-white/5 text-zinc-500"
              )}
            >
              {step.num < current ? (
                <Check className="h-4 w-4" />
              ) : (
                <step.icon className="h-4 w-4" />
              )}
            </div>
            <span
              className={cn(
                "text-xs mt-1.5 hidden sm:block",
                step.num <= current ? "text-cyan-400" : "text-zinc-600"
              )}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={cn(
                "h-px w-12 sm:w-20 mx-2",
                step.num < current ? "bg-cyan-500" : "bg-white/10"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Builder Page ────────────────────────────
export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const isNew = params.id === "new";

  const {
    currentStep,
    prompt,
    selectedTemplate,
    sections,
    isGenerating,
    generationProgress,
    generationStatus,
    setStep,
    nextStep,
    prevStep,
    setPrompt,
    selectTemplate,
    updateSectionPrompt,
    setGenerating,
    setGenerationProgress,
    setGenerationStatus,
    setGeneratedCode,
    reset,
  } = useBuilderStore();

  // Generation simulation
  const startGeneration = () => {
    setGenerating(true);
    setGenerationProgress(0);
    setGenerationStatus("Initializing...");

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 8 + 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setGenerationProgress(100);
        setGenerationStatus("Website generated successfully!");
        setTimeout(() => {
          setGenerating(false);
          setGeneratedCode("<div>Generated Website</div>");
          nextStep(); // Move to section editor
        }, 500);
      }
      setGenerationProgress(Math.min(100, progress));
      const msgIndex = Math.min(
        Math.floor((progress / 100) * generationMessages.length),
        generationMessages.length - 1
      );
      setGenerationStatus(generationMessages[msgIndex]);
    }, 400);
  };

  // Reset on mount for new
  useEffect(() => {
    if (isNew) reset();
  }, [isNew]);

  return (
    <div className="min-h-screen">
      <section className="pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Steps indicator */}
          <StepIndicator current={currentStep} />

          {/* Step content */}
          <AnimatePresence mode="wait">
            {/* Step 1: Prompt */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <FadeInView className="text-center mb-10">
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Step 1
                  </Badge>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Describe Your Website
                  </h1>
                  <p className="text-zinc-400 max-w-2xl mx-auto">
                    Tell our AI what you want. Be as detailed as you like — the more context, the
                    better the result.
                  </p>
                </FadeInView>

                <div className="max-w-2xl mx-auto">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your ideal website...&#10;&#10;Example: I want a modern SaaS landing page for my project management tool. It should have a hero section with an animated demo, a features grid with 4 columns, pricing table with 3 tiers, and a smooth scroll layout with dark theme..."
                    rows={8}
                    className="w-full resize-none rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 p-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50"
                  />

                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xs text-zinc-600">
                      Tip: Include your industry, style preferences, and key features
                    </p>
                    <GradientButton
                      onClick={nextStep}
                      disabled={!prompt.trim()}
                    >
                      Choose Template <ArrowRight className="h-4 w-4 ml-2" />
                    </GradientButton>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Template Selector */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <FadeInView className="text-center mb-10">
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
                    <Layout className="h-3 w-3 mr-1" />
                    Step 2
                  </Badge>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Choose a Template
                  </h1>
                  <p className="text-zinc-400 max-w-2xl mx-auto">
                    Pick a starting point. Our AI will customize it based on your description.
                  </p>
                </FadeInView>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {templates.map((template) => {
                    const Icon = templateIcons[template.icon] || Layout;
                    const isSelected = selectedTemplate === template.id;
                    return (
                      <button
                        key={template.id}
                        onClick={() => selectTemplate(template.id)}
                        className="text-left"
                      >
                        <GlassCard
                          className={cn(
                            "h-full transition-all duration-200",
                            isSelected && "ring-2 ring-cyan-500"
                          )}
                          hover={false}
                        >
                          <div
                            className={cn(
                              "h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-colors",
                              isSelected ? "gradient-cyan" : "bg-white/5"
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-6 w-6",
                                isSelected ? "text-white" : "text-zinc-400"
                              )}
                            />
                          </div>
                          <h3 className="font-semibold text-white mb-1">{template.name}</h3>
                          <p className="text-sm text-zinc-400">{template.description}</p>
                        </GlassCard>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between mt-8">
                  <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="text-zinc-400 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                  </Button>
                  <GradientButton
                    onClick={() => {
                      if (selectedTemplate) {
                        startGeneration();
                        setStep(3);
                      }
                    }}
                    disabled={!selectedTemplate}
                  >
                    Generate Website <Zap className="h-4 w-4 ml-2" />
                  </GradientButton>
                </div>
              </motion.div>
            )}

            {/* Step 3: Generation Progress */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-lg mx-auto"
              >
                <FadeInView className="text-center mb-10">
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                    Step 3
                  </Badge>
                  <h1 className="text-3xl font-bold text-white mb-4">
                    AI is Building Your Website
                  </h1>
                  <p className="text-zinc-400">This will only take a moment...</p>
                </FadeInView>

                <GlassCard className="p-8 text-center" hover={false}>
                  {/* Animated circles */}
                  <div className="relative h-32 w-32 mx-auto mb-8">
                    <svg className="h-32 w-32 -rotate-90" viewBox="0 0 128 128">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 56}
                        strokeDashoffset={2 * Math.PI * 56 * (1 - generationProgress / 100)}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#00E5FF" />
                          <stop offset="100%" stopColor="#0066FF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {Math.round(generationProgress)}%
                      </span>
                    </div>
                  </div>

                  <p className="text-cyan-400 font-medium mb-2">{generationStatus}</p>

                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden mt-4">
                    <motion.div
                      className="h-full rounded-full gradient-cyan"
                      initial={{ width: 0 }}
                      animate={{ width: `${generationProgress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Step 4: Section Editor */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <FadeInView className="text-center mb-10">
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Step 4
                  </Badge>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Refine Your Sections
                  </h1>
                  <p className="text-zinc-400 max-w-2xl mx-auto">
                    Review each section and reprompt if you want changes. When you are happy, move to
                    the preview.
                  </p>
                </FadeInView>

                <div className="max-w-2xl mx-auto space-y-3 mb-8">
                  {sections.map((section) => (
                    <FadeInView key={section.id} delay={0.05}>
                      <SectionEditor
                        section={section}
                        onUpdatePrompt={updateSectionPrompt}
                      />
                    </FadeInView>
                  ))}
                </div>

                <div className="flex justify-between max-w-2xl mx-auto">
                  <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="text-zinc-400 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                  </Button>
                  <GradientButton onClick={nextStep}>
                    Preview Website <Monitor className="h-4 w-4 ml-2" />
                  </GradientButton>
                </div>
              </motion.div>
            )}

            {/* Step 5: Preview */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <FadeInView className="text-center mb-10">
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
                    <Monitor className="h-3 w-3 mr-1" />
                    Step 5
                  </Badge>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Live Preview
                  </h1>
                  <p className="text-zinc-400 max-w-2xl mx-auto">
                    See how your website looks across different devices. Ready to go live?
                  </p>
                </FadeInView>

                <PreviewPanel />

                <div className="flex justify-between max-w-2xl mx-auto mt-8">
                  <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="text-zinc-400 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Edit
                  </Button>
                  <Link href={`/preview/${params.id}`}>
                    <GradientButton>
                      <Play className="h-4 w-4 mr-2" />
                      Full Preview & Deploy
                    </GradientButton>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

// ─── Preview Panel Component ──────────────────────

function PreviewPanel() {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const deviceClasses = {
    desktop: "w-full",
    tablet: "max-w-[768px]",
    mobile: "max-w-[375px]",
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Device toggle */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {[
          { id: "desktop" as const, icon: Monitor, label: "Desktop" },
          { id: "tablet" as const, icon: Tablet, label: "Tablet" },
          { id: "mobile" as const, icon: Smartphone, label: "Mobile" },
        ].map((d) => (
          <button
            key={d.id}
            onClick={() => setDevice(d.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              device === d.id
                ? "gradient-cyan text-white"
                : "text-zinc-400 bg-white/5 hover:bg-white/10"
            )}
          >
            <d.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{d.label}</span>
          </button>
        ))}
      </div>

      {/* Preview frame */}
      <div className="flex justify-center">
        <div
          className={cn(
            "glass rounded-2xl overflow-hidden transition-all duration-300",
            deviceClasses[device]
          )}
        >
          <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/10">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
            </div>
            <div className="flex-1 text-center">
              <div className="inline-block bg-white/5 rounded-md px-4 py-1 text-xs text-zinc-500">
                yourwebsite.ai
              </div>
            </div>
          </div>

          <div
            className="bg-white p-8 flex items-center justify-center"
            style={{ minHeight: device === "mobile" ? 500 : 400 }}
          >
            <div className="text-center">
              <div className="h-16 w-16 rounded-xl gradient-cyan flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-zinc-800 mb-2">Your Website</h3>
              <p className="text-zinc-500 text-sm max-w-xs">
                Your AI-generated website will appear here. Ready to deploy?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
