"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, ExternalLink, Clock, FileText, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { FadeInView, staggerContainer, fadeUp } from "@/components/shared/fade-in-view";
import { GradientButton } from "@/components/shared/gradient-button";
import { useDashboardStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const statusConfig = {
  live: { label: "Live", className: "bg-green-500/10 text-green-400 border-green-500/20" },
  draft: { label: "Draft", className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
  building: {
    label: "Building",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
} as const;

export default function DashboardPage() {
  const { projects } = useDashboardStore();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">Dashboard</h1>
              <p className="text-zinc-400 mt-1">Manage your websites</p>
            </div>
            <Link href="/builder/new">
              <GradientButton size="lg" className="text-base">
                <Plus className="h-5 w-5 mr-2" />
                New Website
              </GradientButton>
            </Link>
          </FadeInView>
        </div>
      </section>

      {/* Quick stats */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Projects", value: projects.length, icon: FileText },
              { label: "Live", value: projects.filter((p) => p.status === "live").length, icon: Zap },
              { label: "In Progress", value: projects.filter((p) => p.status === "building").length, icon: Clock },
              { label: "Drafts", value: projects.filter((p) => p.status === "draft").length, icon: FileText },
            ].map((stat) => (
              <GlassCard key={stat.label} className="p-4" hover={false}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg gradient-cyan flex items-center justify-center">
                    <stat.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-zinc-500">{stat.label}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Projects section */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <h2 className="text-xl font-bold text-white mb-6">Your Websites</h2>
          </FadeInView>

          {projects.length === 0 ? (
            <FadeInView delay={0.1}>
              <div className="glass rounded-2xl p-16 text-center">
                <div className="h-20 w-20 rounded-full gradient-cyan flex items-center justify-center mx-auto mb-6">
                  <Plus className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">No Websites Yet</h3>
                <p className="text-zinc-400 mb-8 max-w-md mx-auto">
                  Start building your first AI-powered website. Describe what you want and let our AI
                  do the rest.
                </p>
                <Link href="/builder/new">
                  <GradientButton size="lg" className="text-base">
                    <Plus className="h-5 w-5 mr-2" />
                    Create Your First Website
                  </GradientButton>
                </Link>
              </div>
            </FadeInView>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {/* New website card */}
              <Link href="/builder/new">
                <motion.div variants={fadeUp}>
                  <GlassCard className="h-full min-h-[220px] flex items-center justify-center border-dashed border-white/10" hover>
                    <div className="text-center">
                      <div className="h-14 w-14 rounded-full gradient-cyan flex items-center justify-center mx-auto mb-4">
                        <Plus className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-white font-medium">New Website</p>
                      <p className="text-sm text-zinc-500">Start from scratch</p>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>

              {projects.map((project) => (
                <motion.div key={project.id} variants={fadeUp}>
                  <Link href={`/builder/${project.id}`}>
                    <GlassCard className="h-full" hover>
                      {/* Thumbnail */}
                      <div className="h-40 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 flex items-center justify-center mb-4">
                        <FileText className="h-10 w-10 text-cyan-400/50" />
                      </div>

                      {/* Info */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-semibold text-white truncate">{project.title}</h3>
                        <Badge
                          className={cn(
                            "shrink-0 border",
                            statusConfig[project.status].className
                          )}
                        >
                          {statusConfig[project.status].label}
                        </Badge>
                      </div>

                      <p className="text-xs text-zinc-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Last edited: {project.lastEdited}
                      </p>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
