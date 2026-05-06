import type { Template } from '@/types';

// ---------------------------------------------------------------------------
// 6 Seed Templates — full HTML documents with Tailwind CSS v4 CDN
// Each template includes multiple data-section elements, dark mode support,
// responsive layout, and modern styling.
// ---------------------------------------------------------------------------

const startupHtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NovaLaunch — Startup Landing Page</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <style>
    .gradient-text { background: linear-gradient(135deg, #6366f1, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .fade-in { animation: fadeIn 0.6s ease-out both; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  </style>
</head>
<body class="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full bg-white/80 dark:bg-gray-950/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
      <span class="text-2xl font-bold gradient-text">NovaLaunch</span>
      <div class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
        <a href="#features" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a>
        <a href="#pricing" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</a>
        <a href="#testimonials" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Testimonials</a>
        <a href="#cta" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Get Started</a>
      </div>
      <button class="md:hidden text-gray-600 dark:text-gray-400"><i class="fas fa-bars text-xl"></i></button>
    </div>
  </nav>

  <!-- Hero -->
  <section data-section="hero" class="pt-32 pb-20 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <span class="inline-block px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-medium rounded-full mb-6 fade-in" style="animation-delay:0.1s">Launching Summer 2025</span>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 fade-in" style="animation-delay:0.2s">
        Build Faster.<br />
        <span class="gradient-text">Scale Smarter.</span>
      </h1>
      <p class="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 fade-in" style="animation-delay:0.3s">
        The all-in-one platform that helps startups launch MVPs in days, not months.
        AI-powered, developer-first, and built for growth.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center fade-in" style="animation-delay:0.4s">
        <a href="#cta" class="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-indigo-500/25">Start Free Trial</a>
        <a href="#features" class="px-8 py-3.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl transition-all">Watch Demo</a>
      </div>
      <div class="mt-16 fade-in" style="animation-delay:0.5s">
        <div class="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-2xl p-2 max-w-4xl mx-auto">
          <div class="bg-white dark:bg-gray-900 rounded-xl shadow-xl p-4">
            <div class="flex items-center gap-2 mb-3"><div class="w-3 h-3 rounded-full bg-red-500"></div><div class="w-3 h-3 rounded-full bg-yellow-500"></div><div class="w-3 h-3 rounded-full bg-green-500"></div></div>
            <pre class="text-xs sm:text-sm text-gray-800 dark:text-gray-200 font-mono overflow-x-auto"><span class="text-green-600 dark:text-green-400">$</span> nova deploy --prod
  <span class="text-blue-600 dark:text-blue-400">✓</span> Building optimised bundle...
  <span class="text-blue-600 dark:text-blue-400">✓</span> Deploying to 12 edge regions
  <span class="text-green-600 dark:text-green-400">✓</span> Site live at https://myapp.novalaunch.io</pre>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section data-section="features" id="features" class="py-20 bg-gray-50 dark:bg-gray-900/50 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest">Everything you need</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3">Built for Modern Teams</h2>
        <p class="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">From rapid prototyping to production-scale deployments — we've got you covered.</p>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-bolt text-indigo-600 dark:text-indigo-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">Lightning Deploy</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Deploy to our global edge network in under 10 seconds. Zero configuration required.</p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-shield-halved text-purple-600 dark:text-purple-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">Enterprise Security</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">SOC 2 Type II certified with end-to-end encryption. Your data stays yours.</p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-pink-100 dark:bg-pink-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-chart-line text-pink-600 dark:text-pink-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">Real-time Analytics</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Understand your users with live dashboards, funnels, and custom event tracking.</p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-robot text-cyan-600 dark:text-cyan-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">AI-Assisted Coding</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Built-in AI pair programmer that understands your entire codebase.</p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-plug text-amber-600 dark:text-amber-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">200+ Integrations</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Connect with Slack, GitHub, Linear, and every tool in your stack.</p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-users text-emerald-600 dark:text-emerald-400 text-xl"></i></div>
          <h3 class="text-xl font-semibold mb-3">Team Collaboration</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Real-time collaborative editing, comments, and role-based access control.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section data-section="pricing" id="pricing" class="py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest">Pricing</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3">Simple, Transparent Pricing</h2>
        <p class="text-gray-600 dark:text-gray-400 mt-4">No hidden fees. No surprises. Cancel anytime.</p>
      </div>
      <div class="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-bold mb-2">Starter</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">For side projects and prototypes</p>
          <div class="mb-6"><span class="text-4xl font-bold">$29</span><span class="text-gray-500 dark:text-gray-400">/mo</span></div>
          <ul class="space-y-3 text-sm mb-8">
            <li><i class="fas fa-check text-green-500 mr-2"></i> 5 projects</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> 10GB bandwidth</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> Community support</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> Basic analytics</li>
          </ul>
          <a href="#" class="block w-full text-center py-3 rounded-xl border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">Get Started</a>
        </div>
        <div class="bg-gradient-to-b from-indigo-600 to-indigo-800 dark:from-indigo-500 dark:to-indigo-700 rounded-2xl p-8 shadow-xl shadow-indigo-500/20 relative scale-105">
          <span class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
          <h3 class="text-xl font-bold mb-2 text-white">Pro</h3>
          <p class="text-sm text-indigo-200 mb-6">For growing businesses and teams</p>
          <div class="mb-6"><span class="text-4xl font-bold text-white">$99</span><span class="text-indigo-200">/mo</span></div>
          <ul class="space-y-3 text-sm mb-8 text-indigo-100">
            <li><i class="fas fa-check text-green-300 mr-2"></i> Unlimited projects</li>
            <li><i class="fas fa-check text-green-300 mr-2"></i> 500GB bandwidth</li>
            <li><i class="fas fa-check text-green-300 mr-2"></i> Priority support</li>
            <li><i class="fas fa-check text-green-300 mr-2"></i> Advanced analytics</li>
            <li><i class="fas fa-check text-green-300 mr-2"></i> Team collaboration</li>
          </ul>
          <a href="#" class="block w-full text-center py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition-colors">Start Free Trial</a>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow">
          <h3 class="text-xl font-bold mb-2">Enterprise</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">For large organizations</p>
          <div class="mb-6"><span class="text-4xl font-bold">$299</span><span class="text-gray-500 dark:text-gray-400">/mo</span></div>
          <ul class="space-y-3 text-sm mb-8">
            <li><i class="fas fa-check text-green-500 mr-2"></i> Everything in Pro</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> Unlimited bandwidth</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> Dedicated support</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> Custom integrations</li>
            <li><i class="fas fa-check text-green-500 mr-2"></i> SLA guarantee</li>
          </ul>
          <a href="#" class="block w-full text-center py-3 rounded-xl border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">Contact Sales</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section data-section="testimonials" id="testimonials" class="py-20 bg-gray-50 dark:bg-gray-900/50 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
      <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-12">Loved by Teams Worldwide</h2>
      <div class="grid sm:grid-cols-3 gap-8">
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 text-left border border-gray-200 dark:border-gray-800">
          <div class="flex text-amber-400 mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <p class="text-gray-700 dark:text-gray-300 mb-6 text-sm leading-relaxed">"NovaLaunch cut our deployment time from hours to seconds. The AI pair programmer alone is worth the subscription."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">SK</div>
            <div><p class="font-semibold text-sm">Sarah Kim</p><p class="text-xs text-gray-500 dark:text-gray-400">CTO, Meridian AI</p></div>
          </div>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 text-left border border-gray-200 dark:border-gray-800">
          <div class="flex text-amber-400 mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <p class="text-gray-700 dark:text-gray-300 mb-6 text-sm leading-relaxed">"We migrated our entire infrastructure to NovaLaunch in one weekend. The migration tools are incredible."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold">MR</div>
            <div><p class="font-semibold text-sm">Marcus Rivera</p><p class="text-xs text-gray-500 dark:text-gray-400">Lead Engineer, Finova</p></div>
          </div>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 text-left border border-gray-200 dark:border-gray-800">
          <div class="flex text-amber-400 mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <p class="text-gray-700 dark:text-gray-300 mb-6 text-sm leading-relaxed">"The analytics dashboard gives us insights we never had before. It's transformed how we make product decisions."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white text-sm font-bold">AL</div>
            <div><p class="font-semibold text-sm">Aisha Lambert</p><p class="text-xs text-gray-500 dark:text-gray-400">Product Director, DataFlow</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section data-section="cta" id="cta" class="py-20 px-4">
    <div class="max-w-4xl mx-auto text-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-500 dark:via-purple-500 dark:to-pink-500 rounded-3xl p-12 sm:p-16 shadow-xl">
      <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Build Faster?</h2>
      <p class="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of startups already shipping faster with NovaLaunch. No credit card required.</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <input type="email" placeholder="Enter your email" class="px-6 py-3.5 rounded-xl border-0 bg-white/20 backdrop-blur-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 flex-1 max-w-sm" />
        <button class="px-8 py-3.5 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors">Get Started Free</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer data-section="footer" class="border-t border-gray-200 dark:border-gray-800 py-12 px-4">
    <div class="max-w-7xl mx-auto grid sm:grid-cols-4 gap-8">
      <div class="col-span-1 sm:col-span-2">
        <span class="text-2xl font-bold gradient-text">NovaLaunch</span>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-3 max-w-xs">Building the future of web deployment. Ship faster, scale smarter.</p>
      </div>
      <div><h4 class="font-semibold mb-4">Product</h4><ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400"><li>Features</li><li>Pricing</li><li>Integrations</li><li>Changelog</li></ul></div>
      <div><h4 class="font-semibold mb-4">Company</h4><ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400"><li>About</li><li>Blog</li><li>Careers</li><li>Contact</li></ul></div>
    </div>
    <div class="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-500">© 2025 NovaLaunch. All rights reserved.</div>
  </footer>
</body>
</html>`;

const portfolioHtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aria Chen — Creative Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <style>
    .grain { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E"); }
  </style>
</head>
<body class="bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300">
  <!-- Header -->
  <header class="fixed top-0 w-full bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md z-50 border-b border-stone-200 dark:border-stone-800">
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
      <span class="text-xl font-light tracking-widest uppercase">Aria Chen</span>
      <nav class="hidden md:flex items-center gap-8 text-sm text-stone-600 dark:text-stone-400">
        <a href="#work" class="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">Work</a>
        <a href="#about" class="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">About</a>
        <a href="#contact" class="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">Contact</a>
      </nav>
    </div>
  </header>

  <!-- Hero -->
  <section data-section="hero" class="min-h-screen flex items-center justify-center px-6 pt-16">
    <div class="text-center max-w-3xl">
      <p class="text-stone-500 dark:text-stone-400 mb-6 text-sm tracking-widest uppercase">Design &amp; Direction</p>
      <h1 class="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-8">
        I create<br />
        <span class="italic font-serif text-stone-400 dark:text-stone-600">meaningful</span><br />
        experiences.
      </h1>
      <p class="text-lg text-stone-600 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">Product designer and creative director helping brands tell their story through thoughtful, human-centered design.</p>
      <div class="flex gap-6 justify-center mt-10">
        <a href="#work" class="px-8 py-3 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 rounded-full text-sm font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors">View Work</a>
        <a href="#contact" class="px-8 py-3 border border-stone-300 dark:border-stone-700 rounded-full text-sm font-medium hover:border-stone-900 dark:hover:border-stone-100 transition-colors">Get in Touch</a>
      </div>
    </div>
  </section>

  <!-- Work Grid -->
  <section data-section="work" id="work" class="py-24 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="mb-12"><span class="text-stone-500 dark:text-stone-400 text-sm tracking-widest uppercase">Selected Projects</span></div>
      <div class="grid sm:grid-cols-2 gap-8">
        <div class="group cursor-pointer">
          <div class="aspect-[4/3] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-amber-200 to-orange-300 dark:from-amber-800 dark:to-orange-900 flex items-center justify-center text-6xl opacity-60">✦</div>
          </div>
          <div class="flex justify-between items-start">
            <div><h3 class="text-xl font-medium">Lumina Brand</h3><p class="text-sm text-stone-500 dark:text-stone-400">Brand identity, Web design</p></div>
            <span class="text-stone-400 dark:text-stone-600 group-hover:translate-x-1 transition-transform"><i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
        <div class="group cursor-pointer">
          <div class="aspect-[4/3] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-rose-200 to-pink-300 dark:from-rose-800 dark:to-pink-900 flex items-center justify-center text-6xl opacity-60">◆</div>
          </div>
          <div class="flex justify-between items-start">
            <div><h3 class="text-xl font-medium">Verdant App</h3><p class="text-sm text-stone-500 dark:text-stone-400">UX research, Product design</p></div>
            <span class="text-stone-400 dark:text-stone-600 group-hover:translate-x-1 transition-transform"><i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
        <div class="group cursor-pointer">
          <div class="aspect-[4/3] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-sky-200 to-blue-300 dark:from-sky-800 dark:to-blue-900 flex items-center justify-center text-6xl opacity-60">●</div>
          </div>
          <div class="flex justify-between items-start">
            <div><h3 class="text-xl font-medium">Atlas Campaign</h3><p class="text-sm text-stone-500 dark:text-stone-400">Art direction, Visual design</p></div>
            <span class="text-stone-400 dark:text-stone-600 group-hover:translate-x-1 transition-transform"><i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
        <div class="group cursor-pointer">
          <div class="aspect-[4/3] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-emerald-200 to-teal-300 dark:from-emerald-800 dark:to-teal-900 flex items-center justify-center text-6xl opacity-60">■</div>
          </div>
          <div class="flex justify-between items-start">
            <div><h3 class="text-xl font-medium">Solstice Magazine</h3><p class="text-sm text-stone-500 dark:text-stone-400">Editorial design, Print</p></div>
            <span class="text-stone-400 dark:text-stone-600 group-hover:translate-x-1 transition-transform"><i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- About -->
  <section data-section="about" id="about" class="py-24 px-6 bg-stone-100 dark:bg-stone-900/50">
    <div class="max-w-6xl mx-auto grid sm:grid-cols-2 gap-16 items-center">
      <div class="aspect-square bg-stone-300 dark:bg-stone-800 rounded-3xl overflow-hidden">
        <div class="w-full h-full bg-gradient-to-br from-stone-400 to-stone-600 dark:from-stone-700 dark:to-stone-900 flex items-center justify-center text-white text-8xl font-light italic">AC</div>
      </div>
      <div>
        <span class="text-stone-500 dark:text-stone-400 text-sm tracking-widest uppercase">About</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-4 mb-6">Designing with<br />purpose.</h2>
        <div class="space-y-4 text-stone-600 dark:text-stone-400 leading-relaxed">
          <p>I'm Aria — a product designer based in San Francisco with over a decade of experience shaping digital products for startups and Fortune 500 companies alike.</p>
          <p>My approach blends strategic thinking with meticulous craftsmanship. Every pixel, every interaction, every micro-copy is an opportunity to delight and inspire.</p>
          <p>I've had the privilege of working with Google, Stripe, Figma, and dozens of ambitious startups.</p>
        </div>
        <div class="flex gap-6 mt-8">
          <span class="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"><i class="fab fa-twitter text-xl"></i></span>
          <span class="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"><i class="fab fa-dribbble text-xl"></i></span>
          <span class="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"><i class="fab fa-linkedin-in text-xl"></i></span>
          <span class="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"><i class="fab fa-instagram text-xl"></i></span>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section data-section="contact" id="contact" class="py-24 px-6 text-center">
    <div class="max-w-2xl mx-auto">
      <p class="text-stone-500 dark:text-stone-400 mb-4 text-sm tracking-widest uppercase">Let's work together</p>
      <h2 class="text-5xl sm:text-6xl font-bold mb-6">Have a project?</h2>
      <p class="text-lg text-stone-600 dark:text-stone-400 mb-10">I'm always open to discussing new projects, creative ideas, or opportunities to push boundaries.</p>
      <a href="mailto:hello@ariachen.design" class="inline-block px-10 py-4 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 rounded-full text-sm font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors">hello@ariachen.design</a>
    </div>
  </section>

  <!-- Footer -->
  <footer data-section="footer" class="border-t border-stone-200 dark:border-stone-800 py-8 px-6 text-center text-sm text-stone-500 dark:text-stone-500">
    <p>&copy; 2025 Aria Chen. Crafted with care.</p>
  </footer>
</body>
</html>`;

const corporateHtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Meridian Group — Corporate Business</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
</head>
<body class="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
      <div class="flex items-center gap-2"><div class="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">M</span></div><span class="font-bold text-lg">Meridian Group</span></div>
      <div class="hidden md:flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
        <a href="#services" class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Services</a>
        <a href="#about" class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">About</a>
        <a href="#team" class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Team</a>
        <a href="#testimonials" class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Testimonials</a>
        <a href="#contact" class="px-5 py-2 bg-blue-700 text-white rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors">Contact</a>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section data-section="hero" class="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-950">
    <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span class="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full mb-6">Trusted by 500+ enterprises</span>
        <h1 class="text-5xl sm:text-6xl font-bold tracking-tight mb-6">Driving Growth Through <span class="text-blue-700 dark:text-blue-400">Innovation</span></h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-xl leading-relaxed">Meridian Group partners with businesses worldwide to deliver strategy, technology, and operations excellence that drive measurable results.</p>
        <div class="flex gap-4">
          <a href="#contact" class="px-8 py-3.5 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors shadow-lg shadow-blue-700/20">Schedule a Consultation</a>
          <a href="#services" class="px-8 py-3.5 border border-gray-300 dark:border-gray-700 font-medium rounded-xl hover:border-blue-700 dark:hover:border-blue-400 transition-colors">Explore Services</a>
        </div>
      </div>
      <div class="hidden lg:block">
        <div class="grid grid-cols-2 gap-4">
          <div class="h-48 bg-gradient-to-br from-blue-200 to-blue-300 dark:from-blue-800 dark:to-blue-900 rounded-2xl"></div>
          <div class="h-48 bg-gradient-to-br from-indigo-200 to-indigo-300 dark:from-indigo-800 dark:to-indigo-900 rounded-2xl mt-8"></div>
          <div class="h-48 bg-gradient-to-br from-sky-200 to-sky-300 dark:from-sky-800 dark:to-sky-900 rounded-2xl -mt-8"></div>
          <div class="h-48 bg-gradient-to-br from-violet-200 to-violet-300 dark:from-violet-800 dark:to-violet-900 rounded-2xl"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats -->
  <section data-section="stats" class="py-16 px-6 border-y border-gray-200 dark:border-gray-800">
    <div class="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div><div class="text-4xl font-bold text-blue-700 dark:text-blue-400">500+</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Enterprise Clients</div></div>
      <div><div class="text-4xl font-bold text-blue-700 dark:text-blue-400">98%</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Client Retention</div></div>
      <div><div class="text-4xl font-bold text-blue-700 dark:text-blue-400">15+</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Years Experience</div></div>
      <div><div class="text-4xl font-bold text-blue-700 dark:text-blue-400">2,000+</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Projects Delivered</div></div>
    </div>
  </section>

  <!-- Services -->
  <section data-section="services" id="services" class="py-20 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="max-w-2xl mb-16">
        <span class="text-blue-700 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest">What We Do</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3">End-to-End Business Solutions</h2>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-chart-pie text-blue-700 dark:text-blue-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Strategy &amp; Consulting</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Data-driven strategies that align your business goals with market opportunities and technological capabilities.</p>
        </div>
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-code text-indigo-700 dark:text-indigo-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Digital Transformation</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Modernize your infrastructure and workflows with cutting-edge cloud, AI, and automation technologies.</p>
        </div>
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-violet-100 dark:bg-violet-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-shield text-violet-700 dark:text-violet-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Risk &amp; Compliance</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Comprehensive risk management frameworks that keep your business secure and regulation-ready.</p>
        </div>
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-users-gear text-cyan-700 dark:text-cyan-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Operations Excellence</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Lean operations, supply chain optimization, and process automation to maximize efficiency.</p>
        </div>
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-graduation-cap text-emerald-700 dark:text-emerald-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Leadership Development</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Executive coaching and leadership programs that build high-performing teams and cultures.</p>
        </div>
        <div class="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-700/30 dark:hover:border-blue-400/30 transition-all group">
          <div class="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><i class="fas fa-globe text-amber-700 dark:text-amber-400 text-lg"></i></div>
          <h3 class="text-xl font-semibold mb-3">Global Expansion</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Market entry strategies, local partnerships, and international compliance for global growth.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- About -->
  <section data-section="about" id="about" class="py-20 px-6 bg-gray-50 dark:bg-gray-900/50">
    <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <span class="text-blue-700 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest">Our Story</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-6">A Legacy of Excellence</h2>
        <div class="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>Founded in 2010, Meridian Group has grown from a three-person consultancy to a global business transformation firm with offices in 12 countries.</p>
          <p>What sets us apart is our commitment to measurable outcomes. We don't just deliver reports — we deliver results that transform bottom lines.</p>
          <p>Our team of 200+ experts brings together deep industry knowledge with cutting-edge technical expertise to solve the world's most complex business challenges.</p>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"><div class="text-3xl font-bold text-blue-700 dark:text-blue-400">$2.5B</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Client Value Created</div></div>
        <div class="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"><div class="text-3xl font-bold text-blue-700 dark:text-blue-400">12</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Global Offices</div></div>
        <div class="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"><div class="text-3xl font-bold text-blue-700 dark:text-blue-400">40%</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Avg. Efficiency Gain</div></div>
        <div class="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"><div class="text-3xl font-bold text-blue-700 dark:text-blue-400">98%</div><div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Client Satisfaction</div></div>
      </div>
    </div>
  </section>

  <!-- Team -->
  <section data-section="team" id="team" class="py-20 px-6">
    <div class="max-w-7xl mx-auto text-center">
      <span class="text-blue-700 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest">Leadership</span>
      <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-12">Meet Our Team</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div><div class="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-blue-300 to-indigo-400 dark:from-blue-700 dark:to-indigo-800 flex items-center justify-center text-white text-4xl font-bold">JD</div></div><h4 class="font-semibold">James Delaney</h4><p class="text-sm text-gray-500 dark:text-gray-400">CEO &amp; Founder</p></div>
        <div><div class="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-emerald-300 to-teal-400 dark:from-emerald-700 dark:to-teal-800 flex items-center justify-center text-white text-4xl font-bold">EW</div></div><h4 class="font-semibold">Elena Wu</h4><p class="text-sm text-gray-500 dark:text-gray-400">Chief Strategy Officer</p></div>
        <div><div class="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-amber-300 to-orange-400 dark:from-amber-700 dark:to-orange-800 flex items-center justify-center text-white text-4xl font-bold">MR</div></div><h4 class="font-semibold">Marcus Reed</h4><p class="text-sm text-gray-500 dark:text-gray-400">CTO</p></div>
        <div><div class="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-rose-300 to-pink-400 dark:from-rose-700 dark:to-pink-800 flex items-center justify-center text-white text-4xl font-bold">SK</div></div><h4 class="font-semibold">Sarah Kim</h4><p class="text-sm text-gray-500 dark:text-gray-400">Managing Partner</p></div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section data-section="testimonials" id="testimonials" class="py-20 px-6 bg-gray-50 dark:bg-gray-900/50">
    <div class="max-w-7xl mx-auto">
      <span class="text-blue-700 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
      <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-12">What Our Clients Say</h2>
      <div class="grid sm:grid-cols-3 gap-8">
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">"Meridian transformed our operations. Within six months, we saw a 35% increase in efficiency and our team was more aligned than ever."</p>
          <div><p class="font-semibold text-sm">Robert Chen</p><p class="text-xs text-gray-500 dark:text-gray-400">CEO, TechVista Inc.</p></div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">"The digital transformation roadmap Meridian created for us was nothing short of brilliant. They truly understand enterprise technology."</p>
          <div><p class="font-semibold text-sm">Amara Singh</p><p class="text-xs text-gray-500 dark:text-gray-400">CIO, GlobalNet Solutions</p></div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">"Working with Meridian was a game-changer. Their strategic insights helped us identify three new revenue streams we hadn't considered."</p>
          <div><p class="font-semibold text-sm">David Park</p><p class="text-xs text-gray-500 dark:text-gray-400">Founder, NexGen Logistics</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section data-section="contact" id="contact" class="py-20 px-6">
    <div class="max-w-4xl mx-auto text-center">
      <span class="text-blue-700 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest">Get in Touch</span>
      <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-6">Let's Transform Your Business</h2>
      <p class="text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">Ready to take your business to the next level? Schedule a complimentary consultation with our team.</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
        <input type="email" placeholder="Your email address" class="flex-1 px-5 py-3.5 border border-gray-300 dark:border-gray-700 rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400" />
        <button class="px-8 py-3.5 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors">Get Started</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer data-section="footer" class="border-t border-gray-200 dark:border-gray-800 py-12 px-6">
    <div class="max-w-7xl mx-auto grid sm:grid-cols-4 gap-8">
      <div class="col-span-1 sm:col-span-2"><div class="flex items-center gap-2"><div class="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">M</span></div><span class="font-bold text-lg">Meridian Group</span></div><p class="text-sm text-gray-500 dark:text-gray-400 mt-3 max-w-xs">Transforming businesses through strategy, technology, and operational excellence.</p></div>
      <div><h4 class="font-semibold mb-4 text-sm">Services</h4><ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400"><li>Strategy</li><li>Digital Transformation</li><li>Risk &amp; Compliance</li><li>Operations</li></ul></div>
      <div><h4 class="font-semibold mb-4 text-sm">Company</h4><ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400"><li>About</li><li>Careers</li><li>News</li><li>Contact</li></ul></div>
    </div>
    <div class="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-500">&copy; 2025 Meridian Group. All rights reserved.</div>
  </footer>
</body>
</html>`;

const blogHtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Canvas — Minimal Blog</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');
    body { font-family: 'Inter', sans-serif; }
    h1, h2, h3, h4 { font-family: 'Playfair Display', serif; }
  </style>
</head>
<body class="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
  <!-- Header -->
  <header class="border-b border-gray-200 dark:border-gray-800">
    <div class="max-w-4xl mx-auto px-6 flex items-center justify-between h-16">
      <div><a href="#" class="font-serif text-2xl font-bold tracking-tight">The Canvas</a><span class="text-xs text-gray-400 dark:text-gray-500 ml-2 hidden sm:inline">Ideas &amp; Inspiration</span></div>
      <nav class="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
        <a href="#" class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">Articles</a>
        <a href="#" class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">About</a>
        <a href="#" class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">Contact</a>
      </nav>
    </div>
  </header>

  <!-- Featured Post -->
  <section data-section="featured" class="py-16 px-6 border-b border-gray-200 dark:border-gray-800">
    <div class="max-w-4xl mx-auto">
      <span class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest">Featured Article</span>
      <div class="mt-6 grid lg:grid-cols-5 gap-8 items-center">
        <div class="lg:col-span-3">
          <div class="flex gap-2 mb-4"><span class="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">Design</span><span class="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">AI</span></div>
          <h2 class="text-3xl sm:text-4xl font-serif font-bold leading-tight mb-4">The Art of Human-Centered AI Design</h2>
          <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">How the best product teams are blending artificial intelligence with genuine human empathy to create experiences that feel anything but automated.</p>
          <div class="flex items-center gap-3 text-sm">
            <div class="w-9 h-9 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
            <div><p class="font-medium">Elena Marchetti</p><p class="text-xs text-gray-500 dark:text-gray-400">May 5, 2025 · 8 min read</p></div>
          </div>
        </div>
        <div class="lg:col-span-2">
          <div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden">
            <div class="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-900 dark:to-orange-800"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Recent Posts -->
  <section data-section="recent-posts" class="py-16 px-6">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-2xl font-serif font-bold mb-8">Recent Articles</h2>
      <div class="space-y-10">
        <article class="grid sm:grid-cols-4 gap-6 group cursor-pointer">
          <div class="sm:col-span-1"><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-blue-100 to-sky-200 dark:from-blue-900 dark:to-sky-800"></div></div></div>
          <div class="sm:col-span-3">
            <div class="flex gap-2 mb-3"><span class="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">Technology</span></div>
            <h3 class="text-xl font-serif font-bold group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">Why We're Betting on Edge Computing for the Next Web</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">Edge computing is reshaping how we think about latency, privacy, and the architecture of modern web applications.</p>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-3">May 2, 2025 · 6 min read</p>
          </div>
        </article>
        <article class="grid sm:grid-cols-4 gap-6 group cursor-pointer">
          <div class="sm:col-span-1"><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-emerald-100 to-teal-200 dark:from-emerald-900 dark:to-teal-800"></div></div></div>
          <div class="sm:col-span-3">
            <div class="flex gap-2 mb-3"><span class="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">Product</span></div>
            <h3 class="text-xl font-serif font-bold group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">Lessons from Building a Zero-to-One Product</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">What I learned about finding product-market fit, saying no to features, and building something people actually want.</p>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-3">April 28, 2025 · 12 min read</p>
          </div>
        </article>
        <article class="grid sm:grid-cols-4 gap-6 group cursor-pointer">
          <div class="sm:col-span-1"><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-purple-100 to-pink-200 dark:from-purple-900 dark:to-pink-800"></div></div></div>
          <div class="sm:col-span-3">
            <div class="flex gap-2 mb-3"><span class="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">Creativity</span></div>
            <h3 class="text-xl font-serif font-bold group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">The Case for Boredom in the Age of AI</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">In a world of infinite content and instant answers, why creative空白 might be the most valuable resource we have.</p>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-3">April 22, 2025 · 7 min read</p>
          </div>
        </article>
        <article class="grid sm:grid-cols-4 gap-6 group cursor-pointer">
          <div class="sm:col-span-1"><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden"><div class="w-full h-full bg-gradient-to-br from-rose-100 to-red-200 dark:from-rose-900 dark:to-red-800"></div></div></div>
          <div class="sm:col-span-3">
            <div class="flex gap-2 mb-3"><span class="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">Engineering</span></div>
            <h3 class="text-xl font-serif font-bold group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">Scaling Real-Time Features with WebSockets</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">A practical guide to building and scaling real-time features using WebSockets, from prototype to millions of connections.</p>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-3">April 18, 2025 · 10 min read</p>
          </div>
        </article>
      </div>

      <!-- Load More -->
      <div class="text-center mt-12">
        <button class="px-8 py-3 border border-gray-300 dark:border-gray-700 rounded-full text-sm font-medium hover:border-gray-900 dark:hover:border-gray-100 transition-colors">Load More Articles</button>
      </div>
    </div>
  </section>

  <!-- Newsletter -->
  <section data-section="newsletter" class="py-16 px-6 bg-gray-50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800">
    <div class="max-w-2xl mx-auto text-center">
      <h2 class="text-2xl font-serif font-bold mb-3">Never Miss a Story</h2>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-8">Get curated articles delivered to your inbox every Sunday.</p>
      <div class="flex gap-3 max-w-md mx-auto">
        <input type="email" placeholder="Enter your email" class="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500" />
        <button class="px-6 py-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">Subscribe</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer data-section="footer" class="py-10 px-6 text-center text-sm text-gray-500 dark:text-gray-500">
    <p>&copy; 2025 The Canvas. All rights reserved.</p>
    <div class="flex justify-center gap-6 mt-4">
      <span class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer">Twitter</span>
      <span class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer">RSS</span>
      <span class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer">GitHub</span>
    </div>
  </footer>
</body>
</html>`;

const saasDashboardHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Orbit — SaaS Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <style>
    .sidebar-link { @apply flex items-center gap-3 px-4 py-2.5 text-sm rounded-xl transition-colors; }
    .stat-card { @apply bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50; }
  </style>
</head>
<body class="bg-gray-950 text-gray-100">
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900/50 border-r border-gray-800 p-4 hidden lg:flex flex-col">
      <div class="flex items-center gap-3 px-4 py-3 mb-8">
        <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">O</span></div>
        <span class="font-bold text-lg">Orbit</span>
        <span class="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full">v2.5</span>
      </div>
      <nav class="flex-1 space-y-1">
        <a href="#" class="sidebar-link bg-indigo-600/20 text-indigo-400 border border-indigo-500/20"><i class="fas fa-chart-pie w-5 text-center"></i> Dashboard</a>
        <a href="#" class="sidebar-link text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"><i class="fas fa-envelope w-5 text-center"></i> Campaigns</a>
        <a href="#" class="sidebar-link text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"><i class="fas fa-users w-5 text-center"></i> Audience</a>
        <a href="#" class="sidebar-link text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"><i class="fas fa-chart-bar w-5 text-center"></i> Analytics</a>
        <a href="#" class="sidebar-link text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"><i class="fas fa-gear w-5 text-center"></i> Settings</a>
      </nav>
      <div class="border-t border-gray-800 pt-4 mt-4">
        <div class="sidebar-link text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"><i class="fas fa-circle-question w-5 text-center"></i> Help &amp; Support</div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <header class="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-950">
        <div class="flex items-center gap-4">
          <i class="fas fa-bars text-gray-400 lg:hidden cursor-pointer"></i>
          <div class="relative">
            <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm"></i>
            <input type="text" placeholder="Search..." class="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
          </div>
        </div>
        <div class="flex items-center gap-4">
          <button class="relative p-2 text-gray-400 hover:text-gray-100 transition-colors">
            <i class="fas fa-bell"></i>
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div class="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer">JD</div>
        </div>
      </header>

      <!-- Dashboard Content -->
      <main class="flex-1 overflow-y-auto p-6">
        <!-- Welcome + Date -->
        <div class="flex items-center justify-between mb-8">
          <div><h1 class="text-2xl font-bold">Dashboard</h1><p class="text-sm text-gray-400 mt-1">Welcome back, James. Here's what's happening.</p></div>
          <div class="flex gap-3">
            <select class="bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
              <option>Last 7 days</option><option>Last 30 days</option><option>Last quarter</option>
            </select>
            <button class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-sm font-medium transition-colors"><i class="fas fa-download mr-2"></i>Export</button>
          </div>
        </div>

        <!-- Stat Cards -->
        <div data-section="stats" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="stat-card">
            <div class="flex justify-between items-start mb-4"><span class="text-sm text-gray-400">Total Revenue</span><span class="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center"><i class="fas fa-dollar-sign text-green-400 text-sm"></i></span></div>
            <div class="text-3xl font-bold">$48,592</div>
            <div class="flex items-center gap-1 mt-2 text-sm"><span class="text-green-400"><i class="fas fa-arrow-up"></i> 12.5%</span><span class="text-gray-500">vs last week</span></div>
          </div>
          <div class="stat-card">
            <div class="flex justify-between items-start mb-4"><span class="text-sm text-gray-400">Active Users</span><span class="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center"><i class="fas fa-users text-blue-400 text-sm"></i></span></div>
            <div class="text-3xl font-bold">2,847</div>
            <div class="flex items-center gap-1 mt-2 text-sm"><span class="text-green-400"><i class="fas fa-arrow-up"></i> 8.3%</span><span class="text-gray-500">vs last week</span></div>
          </div>
          <div class="stat-card">
            <div class="flex justify-between items-start mb-4"><span class="text-sm text-gray-400">Conversion Rate</span><span class="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center"><i class="fas fa-percentage text-purple-400 text-sm"></i></span></div>
            <div class="text-3xl font-bold">3.24%</div>
            <div class="flex items-center gap-1 mt-2 text-sm"><span class="text-red-400"><i class="fas fa-arrow-down"></i> 1.2%</span><span class="text-gray-500">vs last week</span></div>
          </div>
          <div class="stat-card">
            <div class="flex justify-between items-start mb-4"><span class="text-sm text-gray-400">Avg. Session</span><span class="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center"><i class="fas fa-clock text-amber-400 text-sm"></i></span></div>
            <div class="text-3xl font-bold">4m 32s</div>
            <div class="flex items-center gap-1 mt-2 text-sm"><span class="text-green-400"><i class="fas fa-arrow-up"></i> 5.7%</span><span class="text-gray-500">vs last week</span></div>
          </div>
        </div>

        <!-- Charts Row -->
        <div class="grid lg:grid-cols-2 gap-6 mb-8">
          <div class="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
            <h3 class="font-semibold mb-4">Revenue Overview</h3>
            <div class="h-48 flex items-end gap-3">
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:40%"></div><span class="text-xs text-gray-500">Mon</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:65%"></div><span class="text-xs text-gray-500">Tue</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:45%"></div><span class="text-xs text-gray-500">Wed</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:80%"></div><span class="text-xs text-gray-500">Thu</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:55%"></div><span class="text-xs text-gray-500">Fri</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:90%"></div><span class="text-xs text-gray-500">Sat</span></div>
              <div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-indigo-500/30 rounded-t-lg" style="height:70%"></div><span class="text-xs text-gray-500">Sun</span></div>
            </div>
          </div>
          <div class="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
            <h3 class="font-semibold mb-4">Traffic Sources</h3>
            <div class="space-y-4">
              <div><div class="flex justify-between text-sm mb-1"><span>Organic Search</span><span class="text-gray-400">45%</span></div><div class="w-full bg-gray-700 rounded-full h-2"><div class="bg-indigo-500 h-2 rounded-full" style="width:45%"></div></div></div>
              <div><div class="flex justify-between text-sm mb-1"><span>Direct</span><span class="text-gray-400">25%</span></div><div class="w-full bg-gray-700 rounded-full h-2"><div class="bg-purple-500 h-2 rounded-full" style="width:25%"></div></div></div>
              <div><div class="flex justify-between text-sm mb-1"><span>Social Media</span><span class="text-gray-400">18%</span></div><div class="w-full bg-gray-700 rounded-full h-2"><div class="bg-cyan-500 h-2 rounded-full" style="width:18%"></div></div></div>
              <div><div class="flex justify-between text-sm mb-1"><span>Referral</span><span class="text-gray-400">12%</span></div><div class="w-full bg-gray-700 rounded-full h-2"><div class="bg-amber-500 h-2 rounded-full" style="width:12%"></div></div></div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div data-section="recent-activity" class="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
          <h3 class="font-semibold mb-4">Recent Activity</h3>
          <div class="space-y-4">
            <div class="flex items-center gap-4 text-sm">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="flex-1 text-gray-300">New user registration — <span class="text-gray-500">Sarah Johnson created an account</span></span>
              <span class="text-gray-500">2 min ago</span>
            </div>
            <div class="flex items-center gap-4 text-sm">
              <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span class="flex-1 text-gray-300">Payment received — <span class="text-gray-500">Acme Corp paid invoice #INV-042</span></span>
              <span class="text-gray-500">15 min ago</span>
            </div>
            <div class="flex items-center gap-4 text-sm">
              <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span class="flex-1 text-gray-300">Campaign launched — <span class="text-gray-500">Summer Sale 2025 is now live</span></span>
              <span class="text-gray-500">1 hour ago</span>
            </div>
            <div class="flex items-center gap-4 text-sm">
              <div class="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span class="flex-1 text-gray-300">Export completed — <span class="text-gray-500">Q1 report exported by James</span></span>
              <span class="text-gray-500">3 hours ago</span>
            </div>
            <div class="flex items-center gap-4 text-sm">
              <div class="w-2 h-2 bg-red-500 rounded-full"></div>
              <span class="flex-1 text-gray-300">Alert — <span class="text-gray-500">API rate limit at 85%</span></span>
              <span class="text-gray-500">5 hours ago</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</body>
</html>`;

const darkSaaShtml = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nexus AI — Dark SaaS Landing</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <style>
    .glow { box-shadow: 0 0 60px -15px rgba(99,102,241,0.3); }
    .gradient-border { background: linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3), rgba(236,72,153,0.3)); padding: 1px; border-radius: 1rem; }
    .gradient-border > * { border-radius: calc(1rem - 1px); }
  </style>
</head>
<body class="bg-gray-950 text-gray-100">
  <!-- Floating gradient orbs -->
  <div class="fixed inset-0 pointer-events-none overflow-hidden">
    <div class="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-indigo-500/5 rounded-full blur-3xl"></div>
  </div>

  <!-- Nav -->
  <nav class="relative z-10 border-b border-gray-800/60">
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/25"><span class="text-white font-bold text-sm">N</span></div>
        <span class="font-bold text-lg">Nexus AI</span>
      </div>
      <div class="hidden md:flex items-center gap-8 text-sm text-gray-400">
        <a href="#features" class="hover:text-white transition-colors">Features</a>
        <a href="#integrations" class="hover:text-white transition-colors">Integrations</a>
        <a href="#pricing" class="hover:text-white transition-colors">Pricing</a>
        <a href="#cta" class="px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white font-medium transition-all">Get Started</a>
      </div>
      <button class="md:hidden text-gray-400"><i class="fas fa-bars text-xl"></i></button>
    </div>
  </nav>

  <!-- Hero -->
  <section data-section="hero" class="relative z-10 pt-24 pb-20 px-6">
    <div class="max-w-5xl mx-auto text-center">
      <span class="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm rounded-full mb-8">
        <span class="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
        Now in Public Beta
      </span>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
        Intelligence that<br />
        <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">amplifies your team</span>
      </h1>
      <p class="max-w-2xl mx-auto text-lg text-gray-400 mb-10 leading-relaxed">
        Nexus AI helps teams harness the power of large language models without the complexity.
        Deploy AI agents, automate workflows, and unlock insights in minutes.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#cta" class="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/25">Start Free Trial</a>
        <a href="#features" class="px-8 py-3.5 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold rounded-xl border border-gray-700 transition-all">See How It Works</a>
      </div>
      <div class="mt-16">
        <div class="max-w-3xl mx-auto bg-gray-900/80 border border-gray-800 rounded-2xl p-6 glow">
          <div class="flex items-center gap-2 mb-4"><div class="w-3 h-3 rounded-full bg-red-500/80"></div><div class="w-3 h-3 rounded-full bg-yellow-500/80"></div><div class="w-3 h-3 rounded-full bg-green-500/80"></div></div>
          <div class="flex items-start gap-4">
            <div class="w-8 h-8 bg-indigo-600/30 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-robot text-indigo-400 text-sm"></i></div>
            <div class="flex-1">
              <p class="text-sm text-gray-300"><span class="text-indigo-400 font-medium">Nexus AI</span> — I've analyzed your support tickets. 73% are password-reset requests. I've drafted an automated solution.</p>
              <div class="mt-3 flex gap-2"><span class="px-3 py-1 bg-gray-800 rounded-lg text-xs text-gray-400">Deploy automation</span><span class="px-3 py-1 bg-gray-800 rounded-lg text-xs text-gray-400">View analysis</span><span class="px-3 py-1 bg-gray-800 rounded-lg text-xs text-gray-400">Dismiss</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Logo Cloud -->
  <section data-section="logos" class="relative z-10 py-12 border-y border-gray-800/60">
    <div class="max-w-7xl mx-auto px-6">
      <p class="text-center text-sm text-gray-500 mb-8">Trusted by innovative teams worldwide</p>
      <div class="flex flex-wrap justify-center gap-x-12 gap-y-6 text-gray-600">
        <span class="text-2xl font-bold opacity-40">Vercel</span>
        <span class="text-2xl font-bold opacity-40">Linear</span>
        <span class="text-2xl font-bold opacity-40">Raycast</span>
        <span class="text-2xl font-bold opacity-40">Notion</span>
        <span class="text-2xl font-bold opacity-40">Figma</span>
        <span class="text-2xl font-bold opacity-40">Supabase</span>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section data-section="features" id="features" class="relative z-10 py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-indigo-400 font-semibold text-sm uppercase tracking-widest">Platform Features</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3">Everything you need to ship AI</h2>
        <p class="text-gray-400 mt-4 max-w-2xl mx-auto">From prompt management to observability — Nexus AI provides the full toolkit for production AI.</p>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-layer-group text-indigo-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">Prompt Management</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Version control, test, and deploy prompts across your team with built-in A/B testing.</p>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-robot text-purple-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">AI Agents</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Deploy autonomous agents that reason, act, and learn from feedback loops.</p>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-chart-simple text-pink-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">Observability</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Full tracing, monitoring, and cost tracking for every model call in your system.</p>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-shield text-cyan-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">Guardrails</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Define content policies and safety controls that automatically enforce compliance.</p>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-bolt text-emerald-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">Real-time Streaming</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Stream model responses to your users with built-in SSE and WebSocket support.</p>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
          <div class="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center mb-5"><i class="fas fa-puzzle-piece text-amber-400"></i></div>
          <h3 class="text-lg font-semibold mb-3">Integrations</h3>
          <p class="text-sm text-gray-400 leading-relaxed">Seamless connections with Slack, Discord, Zendesk, and 100+ other tools.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Integrations -->
  <section data-section="integrations" id="integrations" class="relative z-10 py-24 px-6 bg-gray-900/30 border-y border-gray-800/60">
    <div class="max-w-7xl mx-auto text-center">
      <span class="text-indigo-400 font-semibold text-sm uppercase tracking-widest">Integrations</span>
      <h2 class="text-4xl sm:text-5xl font-bold mt-3 mb-4">Works with your stack</h2>
      <p class="text-gray-400 mb-12 max-w-2xl mx-auto">Connect Nexus AI to the tools you already use. No complex setup required.</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        <div class="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
          <i class="fab fa-slack text-2xl text-purple-400"></i><span class="text-sm font-medium">Slack</span>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
          <i class="fab fa-github text-2xl text-gray-300"></i><span class="text-sm font-medium">GitHub</span>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
          <i class="fas fa-database text-2xl text-cyan-400"></i><span class="text-sm font-medium">Supabase</span>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
          <i class="fas fa-envelope text-2xl text-amber-400"></i><span class="text-sm font-medium">Resend</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section data-section="pricing" id="pricing" class="relative z-10 py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-indigo-400 font-semibold text-sm uppercase tracking-widest">Pricing</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-3">Simple usage-based pricing</h2>
        <p class="text-gray-400 mt-4">Pay only for what you use. No minimums, no hidden fees.</p>
      </div>
      <div class="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
          <h3 class="text-xl font-bold mb-2">Starter</h3>
          <p class="text-sm text-gray-400 mb-6">For individuals and small projects</p>
          <div class="mb-6"><span class="text-4xl font-bold">$49</span><span class="text-gray-500">/mo</span></div>
          <ul class="space-y-3 text-sm mb-8">
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> 100k tokens/month</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> 3 team members</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> Basic analytics</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> Community support</li>
          </ul>
          <a href="#" class="block w-full text-center py-3 rounded-xl border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 transition-colors">Get Started</a>
        </div>
        <div class="gradient-border">
          <div class="bg-gray-950 p-8 h-full">
            <span class="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full mb-2">Most Popular</span>
            <h3 class="text-xl font-bold mb-2">Pro</h3>
            <p class="text-sm text-gray-400 mb-6">For growing teams and businesses</p>
            <div class="mb-6"><span class="text-4xl font-bold">$199</span><span class="text-gray-500">/mo</span></div>
            <ul class="space-y-3 text-sm mb-8">
              <li><i class="fas fa-check text-emerald-400 mr-2"></i> 1M tokens/month</li>
              <li><i class="fas fa-check text-emerald-400 mr-2"></i> Unlimited team members</li>
              <li><i class="fas fa-check text-emerald-400 mr-2"></i> Advanced analytics</li>
              <li><i class="fas fa-check text-emerald-400 mr-2"></i> Priority support</li>
              <li><i class="fas fa-check text-emerald-400 mr-2"></i> Custom guardrails</li>
            </ul>
            <a href="#" class="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-500 hover:to-purple-500 transition-all">Start Free Trial</a>
          </div>
        </div>
        <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
          <h3 class="text-xl font-bold mb-2">Enterprise</h3>
          <p class="text-sm text-gray-400 mb-6">For large organizations</p>
          <div class="mb-6"><span class="text-4xl font-bold">Custom</span></div>
          <ul class="space-y-3 text-sm mb-8">
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> Custom tokens</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> SSO &amp; SAML</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> Dedicated support</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> Custom SLA</li>
            <li><i class="fas fa-check text-emerald-400 mr-2"></i> On-premise option</li>
          </ul>
          <a href="#" class="block w-full text-center py-3 rounded-xl border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 transition-colors">Contact Sales</a>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section data-section="cta" id="cta" class="relative z-10 py-20 px-6">
    <div class="max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-3xl p-12 sm:p-16">
      <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Ready to amplify your team?</h2>
      <p class="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">Join thousands of teams already building with Nexus AI. No credit card required.</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
        <input type="email" placeholder="Enter your work email" class="flex-1 px-5 py-3.5 bg-gray-800 border border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 placeholder:text-gray-500" />
        <button class="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all">Get Early Access</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer data-section="footer" class="relative z-10 border-t border-gray-800/60 py-12 px-6">
    <div class="max-w-7xl mx-auto grid sm:grid-cols-4 gap-8">
      <div class="col-span-1 sm:col-span-2">
        <div class="flex items-center gap-3"><div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">N</span></div><span class="font-bold text-lg">Nexus AI</span></div>
        <p class="text-sm text-gray-500 mt-3 max-w-xs">Building the infrastructure for the AI-powered enterprise.</p>
      </div>
      <div><h4 class="font-semibold mb-4 text-sm">Product</h4><ul class="space-y-2 text-sm text-gray-500"><li>Features</li><li>Pricing</li><li>Integrations</li><li>Changelog</li></ul></div>
      <div><h4 class="font-semibold mb-4 text-sm">Company</h4><ul class="space-y-2 text-sm text-gray-500"><li>About</li><li>Blog</li><li>Careers</li><li>Contact</li></ul></div>
    </div>
    <div class="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800/60 text-center text-sm text-gray-500">&copy; 2025 Nexus AI. All rights reserved.</div>
  </footer>
</body>
</html>`;

// ---------------------------------------------------------------------------
// Template registry
// ---------------------------------------------------------------------------

export const SEED_TEMPLATES: Template[] = [
  {
    id: 'startup-landing',
    name: 'Startup Landing Page',
    description:
      'Modern startup landing page with hero, feature grid, pricing tiers, testimonials, and CTA. Perfect for SaaS and tech startups.',
    category: 'Startup',
    thumbnail: '/templates/startup-landing.png',
    previewHtml: startupHtml,
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description:
      'Minimal yet expressive portfolio for designers, artists, and creative professionals. Features a project grid, about section, and contact.',
    category: 'Portfolio',
    thumbnail: '/templates/creative-portfolio.png',
    previewHtml: portfolioHtml,
  },
  {
    id: 'corporate-business',
    name: 'Corporate Business',
    description:
      'Professional business website with services, team, testimonials, and contact sections. Ideal for consulting firms and B2B companies.',
    category: 'Corporate',
    thumbnail: '/templates/corporate-business.png',
    previewHtml: corporateHtml,
  },
  {
    id: 'minimal-blog',
    name: 'Minimal Blog',
    description:
      'Clean, content-focused blog layout with featured posts, article grid, and newsletter signup. Designed for writers and publishers.',
    category: 'Blog',
    thumbnail: '/templates/minimal-blog.png',
    previewHtml: blogHtml,
  },
  {
    id: 'saas-dashboard',
    name: 'SaaS Dashboard',
    description:
      'Dark-themed admin dashboard with sidebar navigation, stat cards, charts, and activity feed. Built for SaaS applications.',
    category: 'SaaS',
    thumbnail: '/templates/saas-dashboard.png',
    previewHtml: saasDashboardHtml,
  },
  {
    id: 'dark-saas-landing',
    name: 'Dark SaaS Landing',
    description:
      'Bold dark-themed SaaS marketing page with gradient hero, feature grid, pricing, and CTA. For modern AI and tech brands.',
    category: 'Dark SaaS',
    thumbnail: '/templates/dark-saas-landing.png',
    previewHtml: darkSaaShtml,
  },
];
