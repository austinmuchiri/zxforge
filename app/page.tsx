"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Box,
  BrainCircuit,
  Building2,
  Check,
  ChevronRight,
  CircuitBoard,
  FileUp,
  GraduationCap,
  HeartPulse,
  Hexagon,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Phone,
  Printer,
  Ruler,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Target,
  ToyBrick,
  Trophy,
  X,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

const services = [
  {
    title: "Medical 3D Printing",
    icon: HeartPulse,
    description:
      "Patient-specific, anatomy-aware prints for clinical visualization, education, planning, and assistive devices.",
    items: [
      "Anatomical models",
      "Surgical planning guides",
      "Custom prosthetics",
      "Orthotic devices",
      "Dental and maxillofacial models"
    ],
    metric: "Clinical-ready detail"
  },
  {
    title: "3D Printing & Prototyping",
    icon: Printer,
    description:
      "Rapid iteration for functional parts, concept validation, engineering studies, and polished product mockups.",
    items: [
      "FDM printing",
      "Resin printing",
      "Rapid prototyping",
      "Engineering models",
      "CAD and industrial design"
    ],
    metric: "From CAD to part"
  },
  {
    title: "Laser & Fabrication",
    icon: Zap,
    description:
      "Clean engraving, precise cutting, acrylic work, signage, and fabrication details with crisp finishing.",
    items: [
      "Laser engraving",
      "Laser cutting",
      "Acrylic design and cutting",
      "Custom signage"
    ],
    metric: "Sharp edges, clean finish"
  },
  {
    title: "Brand & Custom Work",
    icon: Sparkles,
    description:
      "Bespoke products for brands, events, gifts, and installations where technical execution needs creative polish.",
    items: ["Personalized gifts", "Branding products", "Bespoke fabrication"],
    metric: "One-off to small batch"
  }
];

const industries = [
  { label: "Healthcare", icon: Activity },
  { label: "Education", icon: GraduationCap },
  { label: "Engineering", icon: CircuitBoard },
  { label: "Architecture", icon: Building2 },
  { label: "Events & Branding", icon: Trophy },
  { label: "Product Development", icon: BrainCircuit },
  { label: "Personal Custom Gifts", icon: ToyBrick },
  { label: "Research & Innovation", icon: Microscope }
];

const processSteps = [
  {
    title: "Share Your Idea",
    description: "Send sketches, CAD, scans, references, or a simple brief."
  },
  {
    title: "Design / CAD Review",
    description: "We assess geometry, material, tolerances, finish, and use case."
  },
  {
    title: "Prototype / Fabricate",
    description: "Parts move into printing, laser cutting, engraving, or assembly."
  },
  {
    title: "Finish & Quality Check",
    description: "Edges, fit, surface, readability, and function are inspected."
  },
  {
    title: "Deliver or Install",
    description: "Completed work is packaged, delivered, or installed in Nairobi."
  }
];

const projects = [
  {
    title: "Anatomical Model",
    category: "Medical 3D Printing",
    description: "High-contrast anatomical reference model for teaching and surgical discussion.",
    icon: HeartPulse,
    gradient: "from-red-500/30 via-zinc-200/12 to-transparent"
  },
  {
    title: "Laser Engraved Wooden Business Card",
    category: "Laser Engraving",
    description: "Fine-line engraved brand card with tactile detail and premium finish.",
    icon: ScanLine,
    gradient: "from-orange-500/30 via-stone-300/14 to-transparent"
  },
  {
    title: "Acrylic Signage",
    category: "Acrylic Design",
    description: "Layered acrylic sign system with clean edges and installation-ready hardware.",
    icon: Layers3,
    gradient: "from-sky-300/20 via-zinc-200/16 to-transparent"
  },
  {
    title: "Engineering Prototype",
    category: "Rapid Prototyping",
    description: "Functional housing prototype made to test assembly, fit, and ergonomics.",
    icon: CircuitBoard,
    gradient: "from-zinc-100/22 via-orange-500/16 to-transparent"
  },
  {
    title: "Custom Gift Product",
    category: "Bespoke Fabrication",
    description: "Personalized small-batch item built with digital fabrication and hand finishing.",
    icon: Sparkles,
    gradient: "from-amber-400/24 via-red-500/14 to-transparent"
  },
  {
    title: "Dental / Maxillofacial Model",
    category: "Clinical Models",
    description: "Detailed resin model for dental visualization, fitting, and case communication.",
    icon: ShieldCheck,
    gradient: "from-teal-300/20 via-zinc-100/14 to-transparent"
  }
];

const sellingPoints = [
  "Precision-focused fabrication",
  "Biomedical and engineering-aware design approach",
  "Fast prototyping",
  "Custom one-off and small-batch production",
  "Nairobi-based local support",
  "Creative + technical execution"
];

const counters = [
  { value: 8, suffix: "+", label: "Industries served" },
  { value: 4, suffix: "", label: "Fabrication lanes" },
  { value: 5, suffix: " step", label: "Quality workflow" },
  { value: 1, suffix: " idea", label: "Minimum starting point" }
];

function AnimatedCounter({
  value,
  suffix,
  label
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 42;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / totalFrames));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 28);
    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <div className="border-l border-white/12 pl-4">
      <div className="font-display text-2xl font-semibold text-white sm:text-3xl">
        {count}
        <span className="text-primary">{suffix}</span>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/48">{label}</p>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/62 sm:text-lg">{description}</p>
    </div>
  );
}

function FloatingIcon({
  className,
  children,
  delay = 0
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
      transition={{ duration: 5, repeat: Infinity, delay, ease: "easeInOut" }}
      className={cn(
        "absolute grid size-12 place-items-center rounded-md border border-white/12 bg-black/32 text-primary shadow-glow backdrop-blur",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0].title);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.35]);

  const activeServiceData = useMemo(
    () => services.find((service) => service.title === activeService) ?? services[0],
    [activeService]
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-primary via-red-500 to-zinc-100"
      />
      <div className="pointer-events-none fixed inset-0 industrial-grid opacity-[0.16] animate-gridMove" />
      <div className="pointer-events-none fixed inset-0 blueprint-lines opacity-70" />

      <header className="fixed inset-x-0 top-3 z-50 px-3">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-lg border border-white/10 bg-black/62 px-4 py-3 shadow-steel backdrop-blur-xl">
          <a href="#home" className="group flex items-center gap-3">
            <span className="relative grid size-9 place-items-center rounded-md border border-primary/45 bg-primary/12">
              <Hexagon className="size-5 text-primary transition-transform duration-300 group-hover:rotate-45" />
              <span className="absolute inset-0 rounded-md shadow-glow" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide text-white">
              ZXforge
            </span>
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/64 transition hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <a href="tel:+254796252689" className="text-sm text-white/58 hover:text-white">
              +254 796 252 689
            </a>
            <Button asChild>
              <a href="#contact">
                Start a Project <ArrowRight />
              </a>
            </Button>
          </div>
          <button
            aria-label="Open menu"
            className="grid size-10 place-items-center rounded-md border border-white/12 text-white lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-2 max-w-7xl rounded-lg border border-white/10 bg-black/86 p-3 shadow-steel backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-medium text-white/74 hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full">
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Start a Project <ArrowRight />
              </a>
            </Button>
          </motion.div>
        )}
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden pt-28">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container grid min-h-[calc(100vh-7rem)] items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/70 backdrop-blur"
            >
              <span className="size-2 rounded-full bg-primary shadow-glow" />
              Nairobi fabrication and 3D print studio
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="text-balance font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl xl:text-7xl"
            >
              Precision Fabrication for Ideas That Need to Become Real.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="mt-6 max-w-2xl text-lg leading-8 text-white/68"
            >
              ZXforge is a Nairobi-based fabrication and 3D print studio specializing in
              medical models, rapid prototyping, laser engraving, acrylic design,
              signage, and custom engineered products.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <a href="#contact">
                  Start a Project <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#services">
                  View Capabilities <ChevronRight />
                </a>
              </Button>
            </motion.div>
            <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {counters.map((counter) => (
                <AnimatedCounter key={counter.label} {...counter} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto aspect-[0.92] w-full max-w-[560px]"
          >
            <FloatingIcon className="-left-2 top-16 sm:-left-8" delay={0.1}>
              <Printer className="size-5" />
            </FloatingIcon>
            <FloatingIcon className="right-0 top-6 sm:-right-4" delay={0.8}>
              <Ruler className="size-5" />
            </FloatingIcon>
            <FloatingIcon className="bottom-20 left-2 sm:-left-6" delay={1.2}>
              <Box className="size-5" />
            </FloatingIcon>

            <div className="absolute inset-8 rounded-lg border border-white/12 bg-gradient-to-br from-white/12 via-white/[0.035] to-black/20 shadow-steel backdrop-blur-2xl" />
            <div className="absolute inset-0 rounded-lg border border-primary/15 bg-radial-forge opacity-90" />
            <div className="absolute left-[12%] right-[12%] top-[18%] h-2 rounded-full bg-white/10">
              <div className="h-full w-1/2 animate-pulseBeam rounded-full bg-gradient-to-r from-transparent via-primary to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[16%] right-[16%] top-[26%] rounded-lg border border-white/14 bg-black/46 p-4 shadow-glow backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-primary">Build Plate</p>
                  <p className="font-display text-xl font-semibold text-white">ZX-042 Prototype</p>
                </div>
                <div className="rounded-md border border-white/12 bg-white/8 px-3 py-1 text-xs text-white/66">
                  97%
                </div>
              </div>
              <div className="relative h-56 overflow-hidden rounded-md border border-white/10 bg-black/40 industrial-grid">
                <div className="absolute inset-x-0 top-16 h-px animate-scan bg-gradient-to-r from-transparent via-primary to-transparent shadow-glow" />
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="absolute inset-0 rounded-lg border border-white/18 bg-gradient-to-br from-zinc-200/16 to-transparent" />
                  <div className="absolute inset-5 rounded-md border border-primary/45 bg-primary/10" />
                  <div className="absolute inset-12 rounded-sm border border-white/20 bg-white/10" />
                </motion.div>
                {Array.from({ length: 12 }).map((_, index) => (
                  <span
                    key={index}
                    className="absolute bottom-8 size-1 rounded-full bg-primary animate-spark"
                    style={{
                      left: `${14 + index * 6}%`,
                      animationDelay: `${index * 0.18}s`
                    }}
                  />
                ))}
              </div>
            </motion.div>
            <div className="absolute bottom-8 right-4 w-52 rounded-lg border border-white/12 bg-black/56 p-4 backdrop-blur-xl sm:right-0">
              <div className="flex items-center gap-3">
                <Target className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-white">Tolerance mindset</p>
                  <p className="text-xs text-white/50">Design, fabricate, inspect.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section id="services" className="relative py-20 md:py-28">
        <div className="container">
          <SectionHeader
            eyebrow="Capabilities"
            title="Technical production lanes for precise custom work."
            description="From clinical model making to laser-finished brand pieces, each service is built around clarity, material judgment, and a clean final result."
          />

          <Tabs value={activeService} onValueChange={setActiveService} className="mb-8">
            <div className="overflow-x-auto pb-3">
              <TabsList className="min-w-max">
                {services.map((service) => (
                  <TabsTrigger key={service.title} value={service.title}>
                    {service.title}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {services.map((service) => (
              <TabsContent key={service.title} value={service.title} className="mt-0" />
            ))}
          </Tabs>

          <div className="grid gap-5 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              const active = activeServiceData.title === service.title;
              return (
                <motion.article
                  key={service.title}
                  layout
                  onMouseEnter={() => setActiveService(service.title)}
                  className={cn(
                    "group relative overflow-hidden rounded-lg border p-6 transition-all duration-300",
                    active
                      ? "border-primary/55 bg-primary/[0.085] shadow-glow"
                      : "border-white/10 bg-white/[0.045] hover:border-white/22 hover:bg-white/[0.07]"
                  )}
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid size-12 place-items-center rounded-md border border-white/12 bg-black/30 text-primary">
                      <Icon className="size-6" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-white/42">
                      {service.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 min-h-[84px] text-sm leading-6 text-white/58">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                        <Check className="size-4 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Explore service <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="process" className="relative py-20 md:py-28">
        <div className="container">
          <SectionHeader
            eyebrow="Process"
            title="A production pipeline from rough idea to finished object."
            description="Every project moves through a practical review and fabrication sequence, so creative work still gets engineering discipline."
          />
          <div className="relative grid gap-4 lg:grid-cols-5">
            <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 lg:block" />
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative rounded-lg border border-white/10 bg-black/36 p-5 backdrop-blur"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-md bg-primary font-display font-semibold text-white shadow-glow">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-white/10 lg:hidden" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/58">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="relative py-20 md:py-28">
        <div className="container">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Featured Work
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl md:text-5xl">
                A showcase built for medical, technical, and branded production.
              </h2>
            </div>
            <Button asChild variant="secondary">
              <a href="#contact">
                Commission work <ArrowRight />
              </a>
            </Button>
          </div>
          <div className="grid auto-rows-[320px] gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  className={cn(
                    "group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-steel",
                    index === 0 || index === 3 ? "md:col-span-2 xl:col-span-1" : ""
                  )}
                >
                  <div className={cn("absolute inset-0 bg-gradient-to-br", project.gradient)} />
                  <div className="absolute inset-0 industrial-grid opacity-25" />
                  <div className="absolute -right-16 -top-16 size-52 rounded-full border border-white/10" />
                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black via-black/72 to-transparent" />
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    className="absolute left-1/2 top-[38%] grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg border border-white/14 bg-black/34 text-primary backdrop-blur"
                  >
                    <Icon className="size-12" />
                  </motion.div>
                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="rounded-full border border-white/12 bg-black/38 px-3 py-1 text-xs font-semibold text-white/72 backdrop-blur">
                      {project.category}
                    </span>
                    <span className="rounded-md border border-primary/35 bg-primary/12 p-2 text-primary opacity-0 transition group-hover:opacity-100">
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5 translate-y-5 transition duration-300 group-hover:translate-y-0">
                    <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/62 opacity-80 transition group-hover:opacity-100">
                      {project.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industries" className="relative py-20 md:py-28">
        <div className="container">
          <SectionHeader
            eyebrow="Industries"
            title="Built for people who need physical precision."
            description="ZXforge serves teams and individuals who need work that can be inspected, handled, installed, tested, taught with, or gifted."
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.label}
                  className="group flex min-h-32 flex-col justify-between rounded-lg border border-white/10 bg-black/28 p-4 transition hover:-translate-y-1 hover:border-primary/45 hover:bg-primary/[0.06]"
                >
                  <Icon className="size-7 text-primary transition group-hover:scale-110" />
                  <p className="font-medium text-white/82">{industry.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="relative py-20 md:py-28">
        <div className="container grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
              Why ZXforge
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Creative fabrication with technical accountability.
            </h2>
          </div>
          <Card>
            <CardContent className="p-6 md:p-8">
              <p className="text-lg leading-8 text-white/70">
                ZXforge is a Nairobi-based fabrication and 3D printing studio built for
                creators, students, engineers, healthcare innovators, brands, and
                businesses that need physical ideas produced with precision. We combine
                technical design, digital fabrication, and creative finishing to transform
                concepts into functional and beautiful products.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {sellingPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-md bg-white/[0.045] p-3">
                    <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm text-white/72">{point}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-28">
        <div className="container">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-steel backdrop-blur-xl">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative p-6 md:p-10">
                <div className="absolute inset-0 bg-radial-forge opacity-80" />
                <div className="relative">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                    Request a Quote
                  </p>
                  <h2 className="font-display text-4xl font-semibold tracking-[-0.02em] text-white md:text-5xl">
                    Have an idea? Let&apos;s forge it.
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-white/64">
                    Send a brief, reference, CAD file note, or problem statement. We will
                    help shape it into a practical fabrication path.
                  </p>
                  <div className="mt-8 space-y-4">
                    {[
                      { icon: Phone, label: "+254 796 252 689", href: "tel:+254796252689" },
                      { icon: Mail, label: "zxforge2026@gmail.com", href: "mailto:zxforge2026@gmail.com" },
                      { icon: MapPin, label: "Nairobi, Kenya", href: "#" }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-3 rounded-md border border-white/10 bg-black/28 p-4 text-white/76 transition hover:border-primary/40 hover:text-white"
                        >
                          <Icon className="size-5 text-primary" />
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
              <form className="space-y-5 border-t border-white/10 p-6 md:p-10 lg:border-l lg:border-t-0">
                {/* TODO: Integrate this form with Resend, EmailJS, Supabase, or Formspree. */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-white/72">Name</span>
                    <Input name="name" placeholder="Your name" autoComplete="name" />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-white/72">Email</span>
                    <Input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-white/72">Phone</span>
                    <Input name="phone" placeholder="+254..." autoComplete="tel" />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-white/72">Project type</span>
                    <Input name="projectType" placeholder="Medical model, signage, prototype..." />
                  </label>
                </div>
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-white/72">Message</span>
                  <Textarea name="message" placeholder="Tell us what you want to make, dimensions, materials, deadline, and finish expectations." />
                </label>
                <div className="rounded-lg border border-dashed border-white/18 bg-black/24 p-5 text-center">
                  <FileUp className="mx-auto mb-3 size-6 text-primary" />
                  <p className="text-sm font-medium text-white/78">Upload file placeholder</p>
                  <p className="mt-1 text-xs text-white/44">CAD, image references, scan exports, or drawings can be added after integration.</p>
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Request Quote <ArrowRight />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="container grid gap-8 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="font-display text-2xl font-semibold text-white">ZXforge</div>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/54">
              Precision crafted. Creatively engineered. Nairobi, Kenya.
            </p>
            <p className="mt-4 text-sm text-white/42">zxforge.studio</p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-white">Services</p>
            <div className="grid gap-2 text-sm text-white/54">
              {services.map((service) => (
                <a key={service.title} href="#services" className="hover:text-primary">
                  {service.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-white">Contact</p>
            <div className="grid gap-2 text-sm text-white/54">
              <a href="tel:+254796252689" className="hover:text-primary">+254 796 252 689</a>
              <a href="mailto:zxforge2026@gmail.com" className="hover:text-primary">zxforge2026@gmail.com</a>
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>
        <div className="container mt-8 border-t border-white/10 pt-6 text-sm text-white/36">
          © {new Date().getFullYear()} ZXforge. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
