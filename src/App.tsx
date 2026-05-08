import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Database,
  Terminal as TerminalIcon,
  Server,
  Cloud,
  Code2,
  GitBranch,
  Sparkles,
  ChevronDown,
  ExternalLink,
  Layers,
  Cpu,
} from "lucide-react";
import "./App.css";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  links?: { label: string; href: string; icon?: "github" | "external" }[];
  status?: string;
  accent: string;
  icon: React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    title: "Pro-Link",
    subtitle: "Internship Management System",
    description:
      "A full-scale Flutter mobile application bridging mentors and interns. Multi-role authentication, complex schema design with seed data, and end-to-end UI/UX from branding to logo iteration.",
    tags: ["Flutter", "Dart", "PostgreSQL", "UI/UX"],
    status: "In development",
    accent: "from-emerald-400/30 to-teal-500/10",
    icon: <Smartphone size={20} className="text-emerald-300" />,
    links: [
      { label: "Source", href: "https://github.com/Anis-Dje", icon: "github" },
    ],
  },
  {
    title: "Cloud Infrastructure",
    subtitle: "Google Cloud / NGINX Deployments",
    description:
      "Configured and deployed NGINX web servers on Google Cloud Compute Engine via Cloud Shell. Earned the Google Cloud Compute badge through timed technical challenges.",
    tags: ["GCP", "NGINX", "Compute Engine", "Cloud Shell"],
    status: "Certified",
    accent: "from-sky-400/30 to-indigo-500/10",
    icon: <Cloud size={20} className="text-sky-300" />,
  },
  {
    title: "Web Deployments",
    subtitle: "Coming soon",
    description:
      "A growing collection of live web experiments and full-stack deployments. Live links will land here as they ship.",
    tags: ["React", "Tailwind", "Soon™"],
    status: "Placeholder",
    accent: "from-fuchsia-400/20 to-rose-500/10",
    icon: <Layers size={20} className="text-fuchsia-300" />,
  },
  {
    title: "Personal Dev Environment",
    subtitle: "Fedora Workstation",
    description:
      "An architected, customized Fedora-based workspace for efficiency: Starship prompt, Nerd Fonts, eza, bat, and a tuned shell for a professional terminal-driven workflow.",
    tags: ["Fedora", "Starship", "eza", "bat", "Bash"],
    status: "Daily driver",
    accent: "from-amber-400/30 to-orange-500/10",
    icon: <TerminalIcon size={20} className="text-amber-300" />,
  },
];

const STACK: {
  category: string;
  icon: React.ReactNode;
  items: string[];
}[] = [
  {
    category: "Mobile",
    icon: <Smartphone size={16} className="text-emerald-300" />,
    items: ["Flutter", "Dart", "Flutter SDK", "IntelliJ IDEA"],
  },
  {
    category: "Database",
    icon: <Database size={16} className="text-sky-300" />,
    items: [
      "PostgreSQL",
      "Neon",
      "Relational Algebra",
      "Schema Design",
      "Normalization (4NF)",
      "psql",
    ],
  },
  {
    category: "Tools / OS",
    icon: <Cpu size={16} className="text-amber-300" />,
    items: [
      "Fedora",
      "Linux",
      "Git",
      "Google Cloud",
      "NGINX",
      "Bash",
      "Starship",
      "Nerd Fonts",
    ],
  },
  {
    category: "Theory",
    icon: <Sparkles size={16} className="text-fuchsia-300" />,
    items: ["Digital Signal Processing", "Nyquist–Shannon", "Horn Clauses", "Formal Logic"],
  },
];

const NAV = [
  { id: "about", label: "about" },
  { id: "work", label: "work" },
  { id: "stack", label: "stack" },
  { id: "contact", label: "contact" },
];

function TerminalCard({
  prompt = "anis@fedora",
  path = "~",
  command,
  children,
  className = "",
}: {
  prompt?: string;
  path?: string;
  command?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm overflow-hidden shimmer-border ${className}`}
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs font-mono-tight text-zinc-500 truncate">
          {prompt}: {path}
        </span>
      </div>
      <div className="px-5 py-5 sm:px-6 sm:py-6 font-mono-tight text-sm sm:text-[0.95rem]">
        {command && (
          <div className="flex items-start gap-2 mb-3">
            <span className="text-emerald-400 select-none">❯</span>
            <span className="text-zinc-300">{command}</span>
          </div>
        )}
        <div className="text-zinc-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-8 sm:mb-12">
      <span className="font-mono-tight text-xs text-emerald-400/80">{index}</span>
      <span className="font-mono-tight text-sm text-zinc-300 tracking-wide">{label}</span>
      <span className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}

function App() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 antialiased selection:bg-emerald-400/30 selection:text-emerald-50 scrollbar-thin">
      {/* Background layers */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-x-0 top-0 h-[60vh] bg-gradient-to-b from-zinc-950/0 via-zinc-950/0 to-zinc-950" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/70 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <a
              href="#top"
              className="flex items-center gap-2 font-mono-tight text-sm text-zinc-200 hover:text-white transition-colors"
            >
              <span className="text-emerald-400">~/</span>
              <span className="font-semibold">anis</span>
              <span className="terminal-cursor text-emerald-400" />
            </a>
            <nav className="hidden md:flex items-center gap-1">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-1.5 rounded-md font-mono-tight text-sm transition-colors ${
                    active === item.id
                      ? "text-emerald-300 bg-emerald-400/5"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <span className="text-zinc-600">/</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Anis-Dje"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-md text-zinc-400 hover:text-emerald-300 hover:bg-white/5 transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-400/5 px-3 py-1.5 font-mono-tight text-sm text-emerald-300 hover:bg-emerald-400/10 transition-colors"
              >
                contact <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative pt-16 sm:pt-24 lg:pt-32 pb-20 sm:pb-32">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tight text-xs text-zinc-400 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              available for collaborations
            </div>

            <p className="font-mono-tight text-emerald-400/90 text-sm sm:text-base mb-4">
              <span className="text-zinc-500">$</span> whoami
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-100 mb-6 leading-[1.05]">
              Hey, I'm <span className="gradient-text">Anis</span>
              <span className="terminal-cursor ml-2 text-emerald-400" />
            </h1>

            <p className="font-mono-tight text-zinc-400 text-sm sm:text-base mb-2 flex items-center gap-2">
              <MapPin size={14} className="text-zinc-500" />
              Constantine, Algeria
            </p>

            <h2 className="text-xl sm:text-2xl lg:text-3xl text-zinc-300 max-w-3xl mb-6 font-medium leading-snug">
              Mobile & Full-Stack Developer focused on{" "}
              <span className="text-emerald-300">Flutter</span> and{" "}
              <span className="text-sky-300">PostgreSQL</span>, with a deep love for the Linux terminal.
            </h2>

            <p className="text-zinc-400 max-w-2xl text-base sm:text-lg leading-relaxed mb-10">
              I build scalable mobile apps and robust database architectures. I sketch UI in
              Figma, normalize tables to 4NF, and tune my Fedora workstation as if it were a
              second IDE.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-16">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-400/10 border border-emerald-400/30 px-4 py-2.5 font-mono-tight text-sm text-emerald-300 hover:bg-emerald-400/15 transition-colors"
              >
                view work <ArrowUpRight size={15} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono-tight text-sm text-zinc-300 hover:bg-white/[0.06] transition-colors"
              >
                get in touch
              </a>
              <a
                href="https://github.com/Anis-Dje"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono-tight text-sm text-zinc-300 hover:bg-white/[0.06] transition-colors"
              >
                <Github size={15} /> github
              </a>
            </div>

            <TerminalCard prompt="anis@fedora" path="~/portfolio" command="cat intro.md">
              <ul className="space-y-1.5 text-zinc-300">
                <li>
                  <span className="text-emerald-400">role:</span>{" "}
                  <span className="text-zinc-300">Mobile & Full-Stack Developer</span>
                </li>
                <li>
                  <span className="text-emerald-400">stack:</span>{" "}
                  <span className="text-zinc-300">Flutter · Dart · PostgreSQL · NGINX · GCP</span>
                </li>
                <li>
                  <span className="text-emerald-400">os:</span>{" "}
                  <span className="text-zinc-300">Fedora Workstation (ex-Kali)</span>
                </li>
                <li>
                  <span className="text-emerald-400">studying:</span>{" "}
                  <span className="text-zinc-300">Computer Science — Databases, DSP, Logic</span>
                </li>
                <li>
                  <span className="text-emerald-400">currently:</span>{" "}
                  <span className="text-zinc-300">Building Pro-Link, an internship management app</span>
                </li>
              </ul>
            </TerminalCard>
          </div>

          <a
            href="#about"
            className="mt-12 inline-flex items-center gap-2 font-mono-tight text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            scroll <ChevronDown size={14} className="animate-bounce" />
          </a>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 py-16 sm:py-24">
          <SectionLabel index="01" label="// about" />
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3 space-y-5 text-zinc-300 text-base sm:text-lg leading-relaxed">
              <p>
                I'm a Computer Science student and self-driven developer based in{" "}
                <span className="text-zinc-100">Constantine, Algeria</span>. My day-to-day
                lives at the intersection of mobile development, relational databases, and
                Linux tooling — places where careful design pays off long after the first
                ship.
              </p>
              <p>
                I started on <span className="text-zinc-100">Kali</span> chasing security
                tooling, then graduated to{" "}
                <span className="text-emerald-300">Fedora</span> when I realized what I
                actually wanted was a clean, fast, predictable workstation. Today my workflow
                is unapologetically terminal-first:{" "}
                <code className="font-mono-tight text-sm rounded bg-white/5 border border-white/10 px-1.5 py-0.5 text-zinc-200">
                  starship
                </code>{" "}
                +{" "}
                <code className="font-mono-tight text-sm rounded bg-white/5 border border-white/10 px-1.5 py-0.5 text-zinc-200">
                  eza
                </code>{" "}
                +{" "}
                <code className="font-mono-tight text-sm rounded bg-white/5 border border-white/10 px-1.5 py-0.5 text-zinc-200">
                  bat
                </code>
                , Nerd Fonts everywhere, and a shell I tune like an instrument.
              </p>
              <p>
                In code I care about clarity over cleverness — schemas normalized to 4NF,
                Flutter widgets composed without ceremony, and infrastructure that is easy to
                reason about. I'm also fascinated by the math behind it all: signal
                processing, formal logic, and the parts of computer science that quietly
                shape what feels like good engineering.
              </p>
            </div>

            <div className="lg:col-span-2">
              <TerminalCard
                prompt="anis@fedora"
                path="~/.config"
                command="neofetch --short"
              >
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                  <span className="text-emerald-400">os</span>
                  <span>Fedora Workstation</span>
                  <span className="text-emerald-400">shell</span>
                  <span>bash + starship</span>
                  <span className="text-emerald-400">editor</span>
                  <span>IntelliJ IDEA, vim</span>
                  <span className="text-emerald-400">cli</span>
                  <span>eza · bat · git · psql</span>
                  <span className="text-emerald-400">db</span>
                  <span>PostgreSQL · Neon</span>
                  <span className="text-emerald-400">mobile</span>
                  <span>Flutter SDK · Dart</span>
                  <span className="text-emerald-400">cloud</span>
                  <span>GCP · NGINX</span>
                  <span className="text-emerald-400">font</span>
                  <span>JetBrainsMono Nerd Font</span>
                </div>
              </TerminalCard>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-24 py-16 sm:py-24">
          <SectionLabel index="02" label="// selected work" />

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="group relative rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-6 sm:p-7 hover:border-emerald-400/30 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <div
                  className={`pointer-events-none absolute -top-1/2 -right-1/3 h-[200%] w-[200%] bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl`}
                />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-md border border-white/10 bg-white/[0.03] flex items-center justify-center">
                        {p.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-100 leading-tight">
                          {p.title}
                        </h3>
                        <p className="font-mono-tight text-xs text-zinc-500">
                          {p.subtitle}
                        </p>
                      </div>
                    </div>
                    {p.status && (
                      <span className="font-mono-tight text-[10px] uppercase tracking-wider text-emerald-300/80 border border-emerald-400/20 bg-emerald-400/5 rounded-full px-2 py-0.5">
                        {p.status}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-[0.95rem] text-zinc-400 leading-relaxed mb-5">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono-tight text-[11px] text-zinc-300 border border-white/10 bg-white/[0.03] rounded px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.links && p.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/5">
                      {p.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-tight text-xs text-zinc-300 hover:text-emerald-300 transition-colors"
                        >
                          {l.icon === "github" ? (
                            <Github size={13} />
                          ) : (
                            <ExternalLink size={13} />
                          )}
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="scroll-mt-24 py-16 sm:py-24">
          <SectionLabel index="03" label="// stack & tools" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STACK.map((s) => (
              <div
                key={s.category}
                className="rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-5 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                  {s.icon}
                  <h3 className="font-mono-tight text-sm text-zinc-200 uppercase tracking-wider">
                    {s.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tight text-sm text-zinc-400 flex items-center gap-2"
                    >
                      <span className="text-emerald-400/70">›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-5">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                <Code2 size={16} className="text-emerald-300" />
                <span className="font-mono-tight text-sm">languages</span>
              </div>
              <p className="font-mono-tight text-sm text-zinc-400">
                Dart · SQL · Bash · Relational Algebra
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-5">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                <GitBranch size={16} className="text-sky-300" />
                <span className="font-mono-tight text-sm">workflow</span>
              </div>
              <p className="font-mono-tight text-sm text-zinc-400">
                Git · IntelliJ · psql · Cloud Shell
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-5">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                <Server size={16} className="text-amber-300" />
                <span className="font-mono-tight text-sm">infra</span>
              </div>
              <p className="font-mono-tight text-sm text-zinc-400">
                NGINX · GCP Compute Engine · Linux
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
          <SectionLabel index="04" label="// contact" />

          <div className="rounded-2xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm p-8 sm:p-12 shimmer-border">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 mb-4 leading-tight">
                Let's <span className="gradient-text">build</span> something.
              </h2>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
                Open to collaborations, internship opportunities, and any project where clean
                code and well-designed databases matter. The fastest way to reach me is
                GitHub or LinkedIn.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/Anis-Dje"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono-tight text-sm text-zinc-200 hover:bg-white/[0.07] transition-colors"
                >
                  <Github size={16} /> github.com/Anis-Dje
                  <ArrowUpRight size={14} className="text-zinc-500" />
                </a>
                <a
                  href="https://www.linkedin.com/in/anis-dje"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono-tight text-sm text-zinc-200 hover:bg-white/[0.07] transition-colors"
                >
                  <Linkedin size={16} /> linkedin
                  <ArrowUpRight size={14} className="text-zinc-500" />
                </a>
                <a
                  href="mailto:mohanis2523@gmail.com"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/5 px-4 py-2.5 font-mono-tight text-sm text-emerald-300 hover:bg-emerald-400/10 transition-colors"
                >
                  <Mail size={16} /> email
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-10 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="font-mono-tight text-xs text-zinc-500">
              © {new Date().getFullYear()} Anis · Built with React, Tailwind & a lot of{" "}
              <code className="text-zinc-300">grep</code>.
            </p>
            <p className="font-mono-tight text-xs text-zinc-500">
              <span className="text-emerald-400">$</span> echo "thanks for visiting"
              <span className="terminal-cursor ml-1 text-emerald-400" />
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
