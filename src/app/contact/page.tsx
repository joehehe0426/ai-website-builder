"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/shared/glass-card";
import { FadeInView } from "@/components/shared/fade-in-view";
import { GradientButton } from "@/components/shared/gradient-button";
import { cn } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const projectTypes = [
  { value: "", label: "Select project type..." },
  { value: "landing-page", label: "Landing Page" },
  { value: "e-commerce", label: "E-commerce" },
  { value: "portfolio", label: "Portfolio" },
  { value: "saas", label: "SaaS Application" },
  { value: "blog", label: "Blog" },
  { value: "other", label: "Other" },
];

const budgets = [
  { value: "", label: "Select budget range..." },
  { value: "free", label: "Free Plan" },
  { value: "pro", label: "Pro ($19/mo)" },
  { value: "enterprise", label: "Enterprise (Custom)" },
  { value: "unsure", label: "Not Sure Yet" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 mb-4">
              <Mail className="h-3 w-3 mr-1" />
              Contact
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Get in Touch</h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Have a project in mind? We would love to hear from you. Send us a message and we will
              respond as soon as possible.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Contact section */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <FadeInView>
                <GlassCard className="p-8" hover={false}>
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-16"
                      >
                        <div className="h-20 w-20 rounded-full gradient-cyan flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 className="h-10 w-10 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-3">Message Sent!</h2>
                        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
                          Thank you for reaching out! We have received your message and will get back
                          to you within 24 hours.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSubmitted(false);
                            setFormData({
                              name: "",
                              email: "",
                              projectType: "",
                              budget: "",
                              message: "",
                            });
                          }}
                          className="border-white/10 text-white hover:bg-white/5 rounded-xl"
                        >
                          Send Another Message
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        <h2 className="text-xl font-bold text-white mb-6">Send Us a Message</h2>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                              Name <span className="text-red-400">*</span>
                            </label>
                            <Input
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="John Doe"
                              className={cn(
                                "bg-white/5 border-white/10 text-white placeholder:text-zinc-500 rounded-xl focus-visible:ring-cyan-500/50",
                                errors.name && "border-red-500/50"
                              )}
                            />
                            {errors.name && (
                              <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                                <AlertCircle className="h-3 w-3" />
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                              Email <span className="text-red-400">*</span>
                            </label>
                            <Input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="john@example.com"
                              className={cn(
                                "bg-white/5 border-white/10 text-white placeholder:text-zinc-500 rounded-xl focus-visible:ring-cyan-500/50",
                                errors.email && "border-red-500/50"
                              )}
                            />
                            {errors.email && (
                              <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                                <AlertCircle className="h-3 w-3" />
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                              Project Type
                            </label>
                            <select
                              name="projectType"
                              value={formData.projectType}
                              onChange={handleChange}
                              className="w-full h-10 px-3 rounded-xl bg-white/5 border border-white/10 text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50"
                            >
                              {projectTypes.map((opt) => (
                                <option key={opt.value} value={opt.value} className="bg-zinc-900">
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                              Budget
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full h-10 px-3 rounded-xl bg-white/5 border border-white/10 text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50"
                            >
                              {budgets.map((opt) => (
                                <option key={opt.value} value={opt.value} className="bg-zinc-900">
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-zinc-300 mb-2">
                            Message <span className="text-red-400">*</span>
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Tell us about your project..."
                            className={cn(
                              "w-full resize-none rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50",
                              errors.message && "border-red-500/50"
                            )}
                          />
                          {errors.message && (
                            <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              {errors.message}
                            </p>
                          )}
                        </div>

                        <GradientButton
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message <Send className="h-4 w-4 ml-2" />
                            </>
                          )}
                        </GradientButton>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </FadeInView>
            </div>

            {/* Office info sidebar */}
            <div className="space-y-6">
              <FadeInView direction="right" delay={0.1}>
                <GlassCard className="p-6" hover={false}>
                  <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg gradient-cyan flex items-center justify-center shrink-0">
                        <Mail className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Email</p>
                        <p className="text-sm text-zinc-400">hello@aiwebsitebuilder.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg gradient-cyan flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Location</p>
                        <p className="text-sm text-zinc-400">
                          San Francisco, CA 94105
                          <br />
                          United States
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg gradient-cyan flex items-center justify-center shrink-0">
                        <Clock className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Response Time</p>
                        <p className="text-sm text-zinc-400">Within 24 hours</p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </FadeInView>

              <FadeInView direction="right" delay={0.2}>
                <GlassCard className="p-6" hover={false}>
                  <h3 className="text-lg font-semibold text-white mb-3">Office Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-400">
                      <span>Mon - Fri</span>
                      <span className="text-white">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Saturday</span>
                      <span className="text-white">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Sunday</span>
                      <span className="text-zinc-500">Closed</span>
                    </div>
                  </div>
                </GlassCard>
              </FadeInView>

              <FadeInView direction="right" delay={0.3}>
                <GlassCard className="p-6" hover={false}>
                  <h3 className="text-lg font-semibold text-white mb-3">Quick Response</h3>
                  <p className="text-sm text-zinc-400 mb-4">
                    For faster assistance, check our FAQ or use the AI chat button in the bottom
                    right corner.
                  </p>
                  <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full gradient-cyan" />
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">75% of inquiries answered within 1 hour</p>
                </GlassCard>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
