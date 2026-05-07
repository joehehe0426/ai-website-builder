"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Layout,
  Repeat,
  CloudLightning,
  Zap,
  Search,
  Clock,
  Smartphone,
  BarChart3,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Loader2,
  Bot,
  MessageCircle,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GradientButton } from "@/components/shared/gradient-button";
import { GlassCard } from "@/components/shared/glass-card";
import { FadeInView, staggerContainer, fadeUp } from "@/components/shared/fade-in-view";
import { AIChat } from "@/components/chat/ai-chat";
import { useAnalyzerStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// ─── Trust Bar ───────────────────────────────────
const trustStats = [
  { value: "10K+", label: "Websites Built" },
  { value: "4.9/5", label: "User Rating" },
  { value: "99.9%", label: "Uptime" },
  { value: "150+", label: "Countries" },
];

// ─── Service Cards ───────────────────────────────
const services = [
  {
    title: "Prompt-to-Code",
    description: "Describe your vision in plain English and watch AI transform it into production-ready code.",
    icon: Sparkles,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "Template + AI",
    description: "Start with a professionally designed template and let AI customize every detail.",
    icon: Layout,
    gradient: "from-blue-500 to-purple-500",
  },
  {
    title: "Section Iteration",
    description: "Refine individual sections without regenerating your entire website. Fast, surgical updates.",
    icon: Repeat,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "One-Click Deploy",
    description: "Go from concept to live website in seconds. Built-in hosting with global CDN.",
    icon: CloudLightning,
    gradient: "from-pink-500 to-cyan-500",
  },
];

// ─── Portfolio Previews ───────────────────────────
const portfolioItems = [
  { title: "Luxora", category: "E-commerce", color: "from-cyan-500/20 to-blue-500/20" },
  { title: "FlowState", category: "SaaS", color: "from-blue-500/20 to-purple-500/20" },
  { title: "LeadStream", category: "Lead Gen", color: "from-purple-500/20 to-pink-500/20" },
  { title: "Artisan", category: "Portfolio", color: "from-pink-500/20 to-cyan-500/20" },
  { title: "CloudKit", category: "SaaS", color: "from-cyan-500/20 to-green-500/20" },
  { title: "ShopWave", category: "E-commerce", color: "from-green-500/20 to-blue-500/20" },
];

// ─── Testimonials ────────────────────────────────
const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, TechStart",
    content:
      "This platform completely transformed how we build websites. What used to take weeks now takes minutes. The AI understands context remarkably well.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Freelance Designer",
    content:
      "I was skeptical at first, but the section iteration feature is a game-changer. I can fine-tune every part of the site without starting over.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    content:
      "We've built 12 landing pages this month alone. The one-click deploy and AI optimization have cut our production time by 80%.",
    rating: 5,
  },
  {
    name: "James Park",
    role: "CTO, DataFlow Inc",
    content:
      "The AI-generated code is clean and production-ready. We've deployed several client sites built entirely through this platform.",
    rating: 5,
  },
];

// ─── Pricing Plans ────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started",
    features: [
      "1 website",
      "Basic templates",
      "AI prompt-to-code",
      "Community support",
      "1GB storage",
    ],
    notIncluded: ["Custom domain", "Advanced analytics", "Priority support"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    description: "Best for professionals",
    features: [
      "Unlimited websites",
      "All templates",
      "AI section iteration",
      "Priority support",
      "10GB storage",
      "Custom domain",
      "Advanced analytics",
    ],
    notIncluded: ["Team workspace"],
    cta: "Start Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large teams",
    features: [
      "Everything in Pro",
      "Unlimited everything",
      "Custom integrations",
      "Dedicated support",
      "Team workspace",
      "SLA guarantee",
      "White-label option",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
  },
];

// ─── FAQ Data ─────────────────────────────────────
const faqs = [
  {
    q: "How does the AI build websites?",
    a: "Our AI analyzes your description or chosen template and generates production-ready HTML/CSS/JS code. You describe what you want, and the AI creates it section by section, which you can then iterate on.",
  },
  {
    q: "Can I customize the AI-generated code?",
    a: "Absolutely! Every section can be individually edited or reprompted. You have full control over the generated output, and you can always fine-tune specific parts without regenerating everything.",
  },
  {
    q: "Do I need coding experience?",
    a: "Not at all! The platform is designed for everyone. You can describe your vision in plain English, and the AI handles the technical implementation. Developers can also dive into the generated code for fine-grained control.",
  },
  {
    q: "What kind of websites can I build?",
    a: "Anything from landing pages and portfolio sites to full e-commerce stores and SaaS platforms. Our templates cover a wide range of categories, and the AI can adapt to virtually any use case.",
  },
  {
    q: "Can I host my site elsewhere?",
    a: "Yes! You can export the code at any time and host it anywhere. Our platform includes free hosting with a global CDN, but there are no lock-in contracts.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes, our Free plan includes 1 website, basic templates, and AI prompt-to-code features. Upgrade to Pro or Enterprise when you need more power and flexibility.",
  },
];

// ─── Analyzer Section ─────────────────────────────
function WebsiteAnalyzerSection() {
  const { url, analyzing, result, setUrl, runAnalysis } = useAnalyzerStore();

  const scores = result
    ? [
        { label: "Load Time", value: result.loadTime, unit: "s", color: "text-cyan-400" },
        { label: "SEO Score", value: result.seoScore, unit: "%", color: "text-blue-400" },
        {
          label: "AI Readiness",
          value: result.aiReadiness,
          unit: "%",
          color: "text-purple-400",
        },
        {
          label: "Mobile Score",
          value: result.mobileScore,
          unit: "%",
          color: "text-green-400",
        },
      ]
    : [];

  return (
    <section id="analyzer" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-12">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <Search className="h-3 w-3 mr-1" />
            Website Analyzer
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Analyze Your Website
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Enter any URL to get instant insights on performance, SEO, AI readiness, and mobile
            optimization.
          </p>
        </FadeInView>

        <FadeInView delay={0.1} className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-3">
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter your website URL..."
              className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 h-12 rounded-xl focus-visible:ring-cyan-500/50"
            />
            <GradientButton
              onClick={runAnalysis}
              disabled={!url.trim() || analyzing}
              className="h-12 px-6"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </GradientButton>
          </div>
        </FadeInView>

        <AnimatePresence>
          {analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <div className="glass rounded-2xl p-8 max-w-lg w-full">
                <div className="flex items-center gap-4 mb-6">
                  <Loader2 className="h-6 w-6 animate-spin text-cyan-400" />
                  <div>
                    <p className="text-white font-medium">Analyzing {url}</p>
                    <p className="text-sm text-zinc-400">Running comprehensive checks...</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {["Testing load speed...", "Checking SEO factors...", "Evaluating AI readiness...", "Testing mobile responsiveness..."].map(
                    (step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.4 }}
                        className="flex items-center gap-2 text-sm text-zinc-400"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        {step}
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {result && !analyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto"
            >
              <GlassCard className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Analysis Results</h3>
                    <p className="text-sm text-zinc-400">{url}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-cyan-text">{result.overall}</div>
                    <p className="text-xs text-zinc-500">Overall</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {scores.map((score) => (
                    <div
                      key={score.label}
                      className="glass rounded-xl p-4 text-center"
                    >
                      <div className={cn("text-2xl font-bold", score.color)}>
                        {score.value}
                        <span className="text-sm font-normal">{score.unit}</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{score.label}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Recommendations */}
              <GlassCard className="p-8 mt-6">
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="h-5 w-5 text-amber-400" />
                  <h3 className="text-white font-semibold text-lg">AI Recommendations</h3>
                </div>
                <div className="space-y-4">
                  {result.recommendations.map((rec, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1 h-5 w-5 rounded-full bg-amber-400/20 flex items-center justify-center shrink-0">
                        <div className="h-2 w-2 rounded-full bg-amber-400" />
                      </div>
                      <p className="text-sm text-zinc-300 leading-relaxed">{rec}</p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── Testimonial Carousel ──────────────────────────
function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  };

  const paginate = (newDir: number) => {
    setDirection(newDir);
    setCurrent((prev) => (prev + newDir + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-12">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <Star className="h-3 w-3 mr-1" />
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Loved by Thousands
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            See what our users are saying about their experience building websites with AI.
          </p>
        </FadeInView>

        <FadeInView delay={0.1}>
          <div className="relative max-w-2xl mx-auto">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="glass rounded-2xl p-8 md:p-10"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                  <p className="text-lg text-zinc-200 leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full gradient-cyan flex items-center justify-center text-white text-sm font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{t.name}</p>
                      <p className="text-zinc-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-3 mt-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => paginate(-1)}
                className="h-10 w-10 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === current ? "w-6 bg-cyan-400" : "w-2 bg-white/20"
                    )}
                  />
                ))}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => paginate(1)}
                className="h-10 w-10 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

// ─── Hero Section ─────────────────────────────────
function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-6 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            AI-Powered Website Building
          </Badge>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Build Your Website{" "}
            <span className="gradient-cyan-text">With AI</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Describe your vision in plain English and watch AI transform it into a stunning,
            production-ready website. No coding required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <GradientButton size="lg" className="text-base px-8 py-6">
                Start Building Free
                <ArrowRight className="h-5 w-5 ml-2" />
              </GradientButton>
            </Link>
            <Link href="/portfolio">
              <Button
                variant="outline"
                size="lg"
                className="text-base border-white/10 text-white hover:bg-white/5 hover:text-white px-8 py-6 rounded-xl"
              >
                View Portfolio
              </Button>
            </Link>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────
function TrustBar() {
  return (
    <section className="py-12 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {trustStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-cyan-text mb-1">
                {stat.value}
              </div>
              <p className="text-sm text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────
function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-16">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <Zap className="h-3 w-3 mr-1" />
            Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            From concept to launch, our AI platform handles every step of website creation.
          </p>
        </FadeInView>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeUp}>
              <GlassCard glow className="h-full">
                <div
                  className={cn(
                    "h-12 w-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br",
                    service.gradient
                  )}
                >
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{service.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Portfolio Preview ────────────────────────────
function PortfolioPreview() {
  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-16">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <Layout className="h-3 w-3 mr-1" />
            Portfolio
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Recent Works
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Browse through websites built with our AI platform. Each one is unique and
            production-ready.
          </p>
        </FadeInView>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioItems.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <GlassCard className="p-0 overflow-hidden group h-full" hover>
                <div
                  className={cn(
                    "h-48 bg-gradient-to-br flex items-center justify-center",
                    item.color
                  )}
                >
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white/30">{item.title.charAt(0)}</div>
                  </div>
                </div>
                <div className="p-5">
                  <Badge className="mb-2 bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20">
                    {item.category}
                  </Badge>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <FadeInView className="text-center mt-10">
          <Link href="/portfolio">
            <Button
              variant="outline"
              className="border-white/10 text-white hover:bg-white/5 rounded-xl"
            >
              View All Projects <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </FadeInView>
      </div>
    </section>
  );
}

// ─── Pricing Section ──────────────────────────────
function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-16">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <BarChart3 className="h-3 w-3 mr-1" />
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </FadeInView>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={fadeUp} className="relative">
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="gradient-cyan text-white border-0 px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <GlassCard
                className={cn(
                  "h-full p-8",
                  plan.popular && "ring-1 ring-cyan-500/50"
                )}
                hover={false}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-zinc-500 text-sm">/month</span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-400">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                  {plan.notIncluded.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-zinc-600"
                    >
                      <X className="h-4 w-4 mt-0.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {plan.popular ? (
                  <GradientButton className="w-full">{plan.cta}</GradientButton>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full border-white/10 text-white hover:bg-white/5 rounded-xl"
                  >
                    {plan.cta}
                  </Button>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── FAQ Section ──────────────────────────────────
function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-white/[0.02]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center mb-12">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
            <MessageCircle className="h-3 w-3 mr-1" />
            FAQ
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-400">
            Got questions? We have answers. If you cannot find what you are looking for, reach out.
          </p>
        </FadeInView>

        <FadeInView delay={0.1}>
          <Accordion defaultValue={["faq-0"]} className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass rounded-xl border border-white/5 px-6"
              >
                <AccordionTrigger className="text-white font-medium hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeInView>
      </div>
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────
function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <FadeInView>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Build Your Website?
          </h2>
          <p className="text-lg text-zinc-400 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already built stunning websites with AI. Start for free,
            no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <GradientButton size="lg" className="text-base px-8 py-6">
                Start Building Free
                <ArrowRight className="h-5 w-5 ml-2" />
              </GradientButton>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="text-base border-white/10 text-white hover:bg-white/5 rounded-xl px-8 py-6"
              >
                Talk to Sales
              </Button>
            </Link>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <WebsiteAnalyzerSection />
      <PortfolioPreview />
      <TestimonialCarousel />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <AIChat />
    </>
  );
}
