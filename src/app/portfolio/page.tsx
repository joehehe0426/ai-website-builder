"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { FadeInView, staggerContainer, fadeUp } from "@/components/shared/fade-in-view";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const categories = ["All", "E-commerce", "SaaS", "Lead Gen", "Portfolio"] as const;

const projects = [
  {
    id: 1,
    title: "Luxora",
    category: "E-commerce",
    description:
      "A premium e-commerce platform with AI-powered product recommendations and seamless checkout.",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    id: 2,
    title: "FlowState",
    category: "SaaS",
    description:
      "Project management SaaS with real-time collaboration, kanban boards, and analytics dashboards.",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: 3,
    title: "LeadStream",
    category: "Lead Gen",
    description:
      "High-converting landing page with A/B testing, lead capture forms, and CRM integration.",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: 4,
    title: "Artisan",
    category: "Portfolio",
    description:
      "Creative portfolio showcasing work with immersive galleries, animations, and case studies.",
    gradient: "from-pink-500/20 to-cyan-500/20",
  },
  {
    id: 5,
    title: "CloudKit",
    category: "SaaS",
    description:
      "Cloud infrastructure dashboard with real-time monitoring, deployment pipelines, and team management.",
    gradient: "from-cyan-500/20 to-green-500/20",
  },
  {
    id: 6,
    title: "ShopWave",
    category: "E-commerce",
    description:
      "Modern online store with dynamic inventory management, payment processing, and mobile-first design.",
    gradient: "from-green-500/20 to-blue-500/20",
  },
  {
    id: 7,
    title: "GrowthHive",
    category: "Lead Gen",
    description:
      "Marketing automation landing page with smart forms, popup triggers, and detailed analytics.",
    gradient: "from-cyan-500/20 to-purple-500/20",
  },
  {
    id: 8,
    title: "StudioLens",
    category: "Portfolio",
    description:
      "Photography portfolio with lightbox galleries, client proofing, and booking integration.",
    gradient: "from-purple-500/20 to-cyan-500/20",
  },
  {
    id: 9,
    title: "NovaCart",
    category: "E-commerce",
    description:
      "Multi-vendor marketplace with seller dashboards, ratings, and secure checkout flows.",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Portfolio</h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Explore websites built with our AI platform. Each project is unique, production-ready,
              and crafted to perfection.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-40 border-y border-white/5 bg-[#0A0A0A]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "gradient-cyan text-white"
                    : "text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project grid */}
      <section className="py-12 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            key={activeCategory}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project) => (
              <motion.div key={project.id} variants={fadeUp} layout>
                <GlassCard className="p-0 overflow-hidden group h-full" hover>
                  <div
                    className={cn(
                      "h-52 bg-gradient-to-br flex items-center justify-center relative overflow-hidden",
                      project.gradient
                    )}
                  >
                    <div className="text-center z-10">
                      <div className="text-5xl font-bold text-white/20">
                        {project.title.charAt(0)}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Project
                      </Button>
                    </div>
                  </div>
                  <div className="p-5">
                    <Badge className="mb-3 bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20">
                      {project.category}
                    </Badge>
                    <h3 className="text-lg font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-zinc-500">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
