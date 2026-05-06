"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  ExternalLink,
  CloudLightning,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/shared/gradient-button";
import { cn } from "@/lib/utils";

export default function PreviewPage() {
  const params = useParams();
  const router = useRouter();
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);

  const deviceClasses = {
    desktop: "w-full",
    tablet: "max-w-[768px]",
    mobile: "max-w-[375px]",
  };

  const handleDeploy = () => {
    setDeploying(true);
    setTimeout(() => {
      setDeploying(false);
      setDeployed(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A]">
      {/* Toolbar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0A0A0A]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <span className="text-sm font-medium text-white hidden sm:inline">
              Preview: Website #{params.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Device toggle */}
            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
              {[
                { id: "desktop" as const, icon: Monitor },
                { id: "tablet" as const, icon: Tablet },
                { id: "mobile" as const, icon: Smartphone },
              ].map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDevice(d.id)}
                  className={cn(
                    "flex items-center justify-center h-8 w-8 rounded-md transition-all",
                    device === d.id
                      ? "bg-white/10 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  <d.icon className="h-4 w-4" />
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-white/10 mx-2 hidden sm:block" />

            {deployed ? (
              <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />
                Deployed!
              </div>
            ) : (
              <GradientButton
                size="sm"
                onClick={handleDeploy}
                disabled={deploying}
                glow={false}
                className="text-xs"
              >
                {deploying ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                    Deploying...
                  </>
                ) : (
                  <>
                    <CloudLightning className="h-3.5 w-3.5 mr-1.5" />
                    Deploy
                  </>
                )}
              </GradientButton>
            )}

            {deployed && (
              <Button
                variant="outline"
                size="sm"
                className="border-white/10 text-white hover:bg-white/5 text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Visit Site
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Preview area */}
      <div className="flex-1 flex items-start justify-center p-4 sm:p-8 overflow-auto bg-gradient-to-b from-[#0A0A0A] via-zinc-900/50 to-[#0A0A0A]">
        {/* Device frame */}
        <motion.div
          layout
          className={cn(
            "w-full transition-all duration-300",
            deviceClasses[device]
          )}
        >
          {/* Browser chrome */}
          <div className="rounded-t-xl overflow-hidden border border-white/10">
            <div className="bg-zinc-800 px-4 py-2.5 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-block bg-zinc-700 rounded-md px-4 py-1 text-xs text-zinc-400">
                  yourwebsite.ai
                </div>
              </div>
              <div className="w-14" />
            </div>
          </div>

          {/* Preview content */}
          <div
            className="bg-white rounded-b-xl overflow-hidden shadow-2xl"
            style={{ minHeight: device === "mobile" ? 600 : 500 }}
          >
            <div className="flex items-center justify-center h-full min-h-[500px] p-8">
              <div className="text-center max-w-md">
                <div className="h-20 w-20 rounded-2xl gradient-cyan flex items-center justify-center mx-auto mb-6">
                  <Monitor className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-800 mb-3">
                  Your Website Preview
                </h2>
                <p className="text-zinc-500 mb-6">
                  This is where your AI-generated website will render. The full preview will be
                  available once the generation is complete.
                </p>
                <div className="flex flex-col gap-3 text-left">
                  {["Hero Section", "Features Grid", "About Section", "Contact Form"].map(
                    (section) => (
                      <div
                        key={section}
                        className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50"
                      >
                        <div className="h-2 w-2 rounded-full bg-cyan-400" />
                        <span className="text-sm text-zinc-600">{section}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Deploy success banner */}
      {deployed && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="border-t border-white/5 bg-green-500/10 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-sm font-medium text-white">Website Deployed Successfully!</p>
                <p className="text-xs text-zinc-400">yourwebsite.ai — Live on global CDN</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-white/10 text-white hover:bg-white/5"
              >
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Visit Site
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/dashboard")}
                className="text-zinc-400 hover:text-white"
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
