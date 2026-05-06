"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Sparkles,
  Zap,
  Globe,
  Image,
  Code,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/lib/store";

interface QuickReply {
  label: string;
  icon: React.ReactNode;
  response: string;
}

const quickReplies: QuickReply[] = [
  {
    label: "How it works",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    response:
      "Our AI builds your website in 4 simple steps:\n\n1. **Describe** what you want in plain English\n2. **Pick a template** from our curated collection\n3. **AI generates** your full website code\n4. **Edit & Deploy** with one click\n\nReady to start? Head to the Dashboard!",
  },
  {
    label: "Features",
    icon: <Zap className="h-3.5 w-3.5" />,
    response:
      "Here's what you get:\n\n- **Prompt-to-Code**: Describe your vision, get production-ready code\n- **Smart Templates**: AI-enhanced templates you can customize\n- **Section Iteration**: Refine individual sections without regenerating everything\n- **One-Click Deploy**: Go live instantly\n- **Responsive Design**: Looks great on all devices\n\nAnything specific you'd like to know more about?",
  },
  {
    label: "Pricing",
    icon: <Globe className="h-3.5 w-3.5" />,
    response:
      "We have 3 plans:\n\n**Free** - $0/mo\n- 1 website, basic templates, community support\n\n**Pro** - $19/mo\n- Unlimited websites, all templates, AI sections, priority support\n\n**Enterprise** - Custom\n- Custom integrations, dedicated support, team workspace\n\nCheck our [Pricing section](#pricing) for details!",
  },
  {
    label: "Templates",
    icon: <Image className="h-3.5 w-3.5" />,
    response:
      "We offer templates for:\n\n- **E-commerce** - Online stores with product catalogs\n- **SaaS** - Software landing pages with feature sections\n- **Lead Gen** - High-converting capture pages\n- **Portfolio** - Creative showcases\n- **Blog** - Content-focused layouts\n\nEach template is AI-enhanced and fully customizable!",
  },
];

const predefinedResponses: Record<string, string> = {
  hello:
    "Hey there! Ready to build something amazing? I can help you get started with your website. Just tell me what you're looking for!",
  hi: "Hi! I'm your AI website building assistant. How can I help you today?",
  help: "I can help you with:\n- Creating a new website from scratch\n- Choosing the right template\n- Understanding our features\n- Pricing questions\n- Technical support\n\nWhat do you need help with?",
  default:
    "Great question! Here's what I'd suggest:\n\n1. **Start fresh** - Go to the Dashboard and click 'New Website'\n2. **Describe your vision** - Tell our AI what you want\n3. **Pick a template** - Choose from our curated collection\n4. **Let AI work** - Your site will be ready in minutes!\n\nIs there anything specific you'd like to know?",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi ") || lower === "hi") {
    return predefinedResponses.hello;
  }
  if (lower.includes("help") || lower.includes("how")) {
    return predefinedResponses.help;
  }
  if (
    lower.includes("template") ||
    lower.includes("design") ||
    lower.includes("theme")
  ) {
    return quickReplies[3].response;
  }
  if (lower.includes("price") || lower.includes("cost") || lower.includes("plan")) {
    return quickReplies[2].response;
  }
  if (lower.includes("feature") || lower.includes("can")) {
    return quickReplies[1].response;
  }
  return predefinedResponses.default;
}

export function AIChat() {
  const { open, messages, isTyping, toggle, addMessage, setTyping } = useChatStore();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMsg = {
      id: Date.now().toString(),
      role: "user" as const,
      content: text,
    };
    addMessage(userMsg);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: "bot" as const,
        content: getBotResponse(text),
      };
      addMessage(botMsg);
      setTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickReply = (response: string) => {
    handleSend(response);
  };

  return (
    <>
      {/* Chat bubble button */}
      <motion.button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full gradient-cyan text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle AI Chat"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </motion.button>

      {/* Chat dialog */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-8rem)] glass rounded-2xl flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-cyan">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">AI Assistant</p>
                <p className="text-xs text-zinc-400">Online - Ready to help</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggle}
                className="h-8 w-8 text-zinc-400 hover:text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                      msg.role === "user"
                        ? "gradient-cyan text-white rounded-br-md"
                        : "bg-white/5 text-zinc-200 rounded-bl-md"
                    )}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/5 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <motion.span
                        className="h-2 w-2 rounded-full bg-zinc-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.span
                        className="h-2 w-2 rounded-full bg-zinc-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.span
                        className="h-2 w-2 rounded-full bg-zinc-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-zinc-500 mb-2">Quick replies</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((qr) => (
                    <button
                      key={qr.label}
                      onClick={() => handleQuickReply(qr.response)}
                      className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {qr.icon}
                      {qr.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-white/10 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus-visible:ring-cyan-500/50 rounded-xl"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isTyping}
                  className="h-10 w-10 gradient-cyan text-white rounded-xl disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
