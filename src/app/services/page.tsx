"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Layout,
  Repeat,
  CloudLightning,
  CheckCircle2,
  ArrowRight,
  Code2,
  Palette,
  Globe,
  Database,
  Shield,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { FadeInView, staggerContainer, fadeUp } from "@/components/shared/fade-in-view";
import { GradientButton } from "@/components/shared/gradient-button";
import Link from "next/link";

const services = [
  {
    title: "Prompt-to-Code",
    description:
      "Describe your vision in natural language and watch our AI generate production-ready code. From landing pages to complex web applications, simply tell us what you need.",
    icon: Sparkles,
    gradient: "from-cyan-500 to-blue-500",
    features: [
      "Natural language descriptions",
      "Context-aware generation",
      "Best practices built-in",
      "SEO-optimized output",
    ],
  },
  {
    title: "Template + AI",
    description:
      "Start with a professionally designed template and let AI customize everything. Choose from our curated collection spanning multiple industries and use cases.",
    icon: Layout,
    gradient: "from-blue-500 to-purple-500",
    features: [
      "Curated template collection",
      "AI-powered customization",
      "Industry-specific designs",
      "Responsive by default",
    ],
  },
  {
    title: "Section Iteration",
    description:
      "Fine-tune individual sections of your website without regenerating everything. Make surgical updates to specific components while preserving the rest of your design.",
    icon: Repeat,
    gradient: "from-purple-500 to-pink-500",
    features: [
      "Targeted section editing",
      "Preserve existing work",
      "Real-time preview",
      "Version history",
    ],
  },
  {
    title: "One-Click Deploy",
    description:
      "Go from concept to live website in seconds. Our platform handles hosting, CDN, SSL, and domain configuration automatically.",
    icon: CloudLightning,
    gradient: "from-pink-500 to-cyan-500",
    features: [
      "Instant deployment",
      "Global CDN included",
      "Auto SSL certificates",
      "Custom domain support",
    ],
  },
];

const processSteps = [
  {
    step: 1,
    title: "Describe",
    description: "Tell our AI what you want in plain English. The more detail, the better the result.",
  },
  {
    step: 2,
    title: "Choose",
    description: "Pick a template from our collection or let AI generate a unique design from scratch.",
  },
  {
    step: 3,
    title: "Generate",
    description: "AI creates your full website code in seconds. Watch as sections come to life.",
  },
  {
    step: 4,
    title: "Refine",
    description: "Iterate on individual sections. Reprompt, tweak, and perfect every detail.",
  },
  {
    step: 5,
    title: "Deploy",
    description: "Go live with one click. Your site is hosted on a global CDN with SSL included.",
  },
];

const techStack = [
  { name: "React", icon: Code2, category: "Frontend" },
  { name: "Next.js", icon: Globe, category: "Framework" },
  { name: "TypeScript", icon: Shield, category: "Language" },
  { name: "Node.js", icon: Database, category: "Backend" },
  { name: "Tailwind CSS", icon: Palette, category: "Styling" },
  { name: "FastAPI", icon: Zap, category: "API" },
  { name: "PostgreSQL", icon: Database, category: "Database" },
  { name: "Redis", icon: Zap, category: "Cache" },
  { name: "Docker", icon: Shield, category: "DevOps" },
  { name: "AWS", icon: CloudLightning, category: "Cloud" },
  { name: "Framer Motion", icon: Sparkles, category: "Animation" },
  { name: "shadcn/ui", icon: Layout, category: "UI" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
              <Zap className="h-3 w-3 mr-1" />
              Services
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              What We Offer
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Comprehensive AI-powered website building services from concept to deployment.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Service breakdown cards */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <GlassCard className="h-full p-8" glow>
                  <div
                    className={`h-14 w-14 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${service.gradient}`}
                  >
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-zinc-400 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2.5">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-24 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center mb-16">
            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
              <ArrowRight className="h-3 w-3 mr-1" />
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              From Idea to Live in 5 Steps
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Our streamlined process takes you from concept to a fully deployed website.
            </p>
          </FadeInView>

          <div className="relative max-w-3xl mx-auto">
            {/* Connecting line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/50 to-transparent hidden md:block" />

            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <FadeInView key={step.step} delay={i * 0.1}>
                  <div className="relative flex items-start gap-6 md:gap-8">
                    {/* Step number */}
                    <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full gradient-cyan text-white font-bold text-lg shadow-lg shadow-cyan-500/20">
                      {step.step}
                    </div>

                    {/* Content */}
                    <div className="glass rounded-xl p-6 flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-zinc-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </FadeInView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center mb-16">
            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
              <Code2 className="h-3 w-3 mr-1" />
              Technology Stack
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Powered by Modern Tech
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              We use cutting-edge technologies to generate production-ready websites.
            </p>
          </FadeInView>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {techStack.map((tech) => (
              <motion.div key={tech.name} variants={fadeUp}>
                <GlassCard className="p-5 text-center" hover>
                  <tech.icon className="h-8 w-8 text-cyan-400 mx-auto mb-3" />
                  <h3 className="text-white font-semibold text-sm">{tech.name}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{tech.category}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeInView>
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-zinc-400 mb-8">
              Let our AI build your next website. Start free, no credit card required.
            </p>
            <Link href="/dashboard">
              <GradientButton size="lg" className="text-base px-8 py-6">
                Start Building <ArrowRight className="h-5 w-5 ml-2" />
              </GradientButton>
            </Link>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
