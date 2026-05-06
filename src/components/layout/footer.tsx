import Link from "next/link";
import { Code2, Heart, Globe } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/services", label: "Services" },
  ],
  Company: [
    { href: "/contact", label: "Contact" },
    { href: "/#faq", label: "FAQ" },
    { href: "/#pricing", label: "Pricing" },
  ],
  Legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-cyan">
                <Code2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">AI Website Builder</span>
            </Link>
            <p className="text-sm text-zinc-400 max-w-xs">
              Build stunning, responsive websites in minutes with the power of artificial
              intelligence.
            </p>
            <div className="flex gap-3 mt-4">
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Globe className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Code2 className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-3">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500 flex items-center gap-1">
            &copy; {new Date().getFullYear()} AI Website Builder. All rights reserved.
          </p>
          <p className="text-sm text-zinc-500 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500" /> by AI
          </p>
        </div>
      </div>
    </footer>
  );
}
