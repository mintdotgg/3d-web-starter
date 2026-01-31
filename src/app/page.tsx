import Link from "next/link";
import { Box, Gamepad2, FileText, LogIn, ArrowRight } from "lucide-react";

const pages = [
  {
    title: "Basic Scene",
    description: "Load a 3D model with OrbitControls",
    href: "/scene",
    icon: Box,
  },
  {
    title: "Playground",
    description: "WASD movement with camera follow",
    href: "/playground",
    icon: Gamepad2,
  },
  {
    title: "Login Demo",
    description: "3D scene with wallet authentication",
    href: "/login",
    icon: LogIn,
  },
  {
    title: "Documentation",
    description: "Learn React Three Fiber patterns",
    href: "/docs",
    icon: FileText,
  },
];

export default function Home() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Hero */}
        <section className="mb-16">
          <h1 className="text-4xl font-semibold tracking-tight">
            3D Web Starter
          </h1>
          <p className="text-white/50 text-lg mt-3 max-w-xl">
            A beginner-friendly React Three Fiber template for hackathons.
            Build immersive 3D web experiences with modern React patterns.
          </p>
        </section>

        {/* Pages Grid */}
        <section className="mb-16">
          <h2 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-6">
            Examples
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group flex items-center gap-4 p-5 bg-card rounded-xl border border-border hover:border-white/20 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <page.icon className="w-5 h-5 text-white/70" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white group-hover:text-white transition-colors">
                    {page.title}
                  </h3>
                  <p className="text-sm text-white/40 truncate">
                    {page.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Setup Notice */}
        <section className="mb-10">
          <div className="p-5 rounded-xl border border-amber-500/20 bg-amber-500/5">
            <h3 className="font-medium text-amber-200/90 mb-2">
              ThirdWeb Setup Required
            </h3>
            <p className="text-sm text-white/50 mb-3">
              The Login Demo requires a free ThirdWeb client ID.
            </p>
            <ol className="text-sm text-white/40 space-y-1.5 ml-4 list-decimal">
              <li>
                Get a client ID from{" "}
                <a
                  href="https://thirdweb.com/dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-200/70 hover:text-amber-200 underline underline-offset-2"
                >
                  thirdweb.com/dashboard
                </a>
              </li>
              <li>
                Create{" "}
                <code className="px-1.5 py-0.5 rounded bg-white/5 font-mono text-xs">
                  .env.local
                </code>{" "}
                with your client ID
              </li>
              <li>Restart the dev server</li>
            </ol>
          </div>
        </section>

        {/* Quick Start */}
        <section>
          <h2 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-4">
            Quick Start
          </h2>
          <div className="p-5 bg-card rounded-xl border border-border">
            <div className="font-mono text-sm space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-white/30">$</span>
                <span className="text-white/70">pnpm install</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white/30">$</span>
                <span className="text-white/70">pnpm dev</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
