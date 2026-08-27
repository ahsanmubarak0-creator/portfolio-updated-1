import { useState, useRef } from "react";
import { Lottie, LottieHandle } from "lottie-react";
import webDevAnimation from "@/assets/web-development.json.asset.json";
import {
  Menu,
  X,
  Linkedin,
  Download,
  BarChart2,
  Settings,
  Layout,
  Layers,
  Briefcase,
  GraduationCap,
  Award,
  ArrowUpRight,
  ShieldCheck,
  Factory,
  HardHat,
  FileText,
  Mail,
  MapPin,
  CheckCircle2,
  Target,
  Building2,
  School,
  BookOpen,
  Shield,
  Instagram,
  Facebook,
  MessageCircle,
  Phone,
  Send,
  Cog,
  Star,
  Quote,
} from "lucide-react";
import { ClipboardList, PieChart, DraftingCompass, BadgeCheck, Code2 } from "lucide-react";
import profilePhoto from "@/assets/profile-ahsan.png";
import projInfra from "@/assets/project-infra.jpg";
import projPowerBi from "@/assets/project-powerbi.jpg";
import projQc from "@/assets/project-qc.jpg";
import eduCCW from "@/assets/edu-ccw.jpg";
import eduEdwardes from "@/assets/edu-edwardes.jpg";
import eduUET from "@/assets/edu-uet.jpg";
import skillPM from "@/assets/skill-pm.png";
import skillData from "@/assets/skill-data.jpg";
import skillQC from "@/assets/skill-qc.jpg";
import skillWebDev from "@/assets/web-dev.jpg";

const NAV = [
  { label: "Home", footerLabel: "Back to top", href: "#home" },
  { label: "Skills", footerLabel: "Engineering toolkit", href: "#skills" },
  { label: "Work Experience", footerLabel: "Career timeline", href: "#experience" },
  { label: "Education", footerLabel: "Academic background", href: "#education" },
  { label: "Certifications", footerLabel: "Professional certificates", href: "#certifications" },
  { label: "Projects", footerLabel: "Selected project work", href: "#projects" },
  { label: "Reviews", footerLabel: "Client & HR reviews", href: "#reviews" },
  { label: "Contact", footerLabel: "Send a message", href: "#contact" },
];

const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/ahsan-mubarak-5874081b9?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  whatsapp: "https://wa.me/923139690996",
  instagram: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=1tlmowk",
  facebook: "https://www.facebook.com/share/198Uq5dnEA/",
  email: "mailto:ahsanmubarak0@gmail.com",
  phone: "03139690996",
};

export function Portfolio() {
  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <main>
        <Home />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Projects />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/70 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight min-w-0">
          <span className="text-foreground truncate">Engr. M. Ahsan Mubarak</span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-primary transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition"
        >
          Hire Me
        </a>
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95">
          <div className="px-4 py-3 flex flex-col gap-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted-foreground hover:text-primary py-1"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary tracking-wide uppercase">
        {eyebrow}
      </div>
      <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function LottieAnimation() {
  const ref = useRef<LottieHandle>(null);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-12 -left-28 sm:-bottom-16 sm:-left-40 lg:-bottom-20 lg:-left-48 w-48 sm:w-64 lg:w-80"
    >
      <Lottie
        lottieRef={ref}
        src={webDevAnimation.url}
        loop
        autoplay
        className="h-auto w-full"
        style={{ background: "transparent", filter: "drop-shadow(0 0 22px color-mix(in oklab, var(--primary) 35%, transparent))" }}
      />
    </div>
  );
}

const SocialLink = ({
  href,
  label,
  Icon,
  color,
}: {
  href: string;
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
  color: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border hover:border-primary transition text-muted-foreground hover:text-primary"
    style={{ ["--brand" as never]: color }}
  >
    <Icon size={18} />
  </a>
);

function Home() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Welcome to my engineering portfolio
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              <span className="text-gradient-cyan">Engr. M. Ahsan Mubarak</span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 text-foreground font-semibold">
                Mechanical Engineer &amp; Project Manager
              </span>
            </h1>
            <p className="mt-4 text-lg text-gold font-medium">
              Mechanical Engineering + Masters in Engineering Management
            </p>
            <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-xl">
              I am a results-driven <span className="text-foreground font-semibold">Mechanical Engineer</span> and
              <span className="text-foreground font-semibold"> Project Manager</span> with{" "}
              <span className="text-foreground font-semibold">6+ years</span> of diversified experience across QC,
              production, and site operations. As a Mechanical Engineer I handle design, inspection, and technical
              documentation; as a Project Manager I plan, schedule, and report on delivery using Primavera P6,
              Power BI, and AutoCAD.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:opacity-90 transition shadow-[0_10px_30px_-10px] shadow-primary/60"
              >
                <Download size={16} /> Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border hover:border-primary/60 hover:text-primary text-foreground px-5 py-3 text-sm font-semibold transition"
              >
                Contact Me <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SocialLink href={SOCIALS.linkedin} label="LinkedIn" Icon={Linkedin} color="#0A66C2" />
              <SocialLink href={SOCIALS.whatsapp} label="WhatsApp" Icon={MessageCircle} color="#25D366" />
              <SocialLink href={SOCIALS.instagram} label="Instagram" Icon={Instagram} color="#E1306C" />
              <SocialLink href={SOCIALS.facebook} label="Facebook" Icon={Facebook} color="#1877F2" />
              <SocialLink href={SOCIALS.email} label="Email" Icon={Mail} color="#EA4335" />
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <BlueprintGrid />
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/30 via-transparent to-gold/20 blur-3xl" />
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96 rounded-full border-2 border-primary/40 p-3 bg-card/40 backdrop-blur">
                <div className="h-full w-full rounded-full overflow-hidden border border-border bg-background">
                  <img
                    src={profilePhoto}
                    alt="Engr. M. Ahsan Mubarak"
                    width={384}
                    height={384}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute -top-3 -right-3 rounded-full bg-gold text-gold-foreground px-3 py-1 text-xs font-semibold shadow">
                  Available
                </span>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-card border border-primary/40 text-primary px-4 py-1 text-xs font-semibold whitespace-nowrap">
                  6+ Years Experience
                </span>
                <LottieAnimation />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: HardHat, label: "6+ Years Experience" },
            { icon: Factory, label: "3+ Major Industrial Projects" },
            { icon: ShieldCheck, label: "100% Quality & Compliance" },
            { icon: Target, label: "Project Management Expert" },
          ].map((s) => (
            <div key={s.label} className="card-surface card-hover p-5 flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                <s.icon size={20} />
              </div>
              <div className="text-sm font-semibold text-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlueprintGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 opacity-40 pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(color-mix(in oklab, var(--primary) 22%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--primary) 22%, transparent) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
        maskImage: "radial-gradient(closest-side, black 55%, transparent 90%)",
      }}
    />
  );
}

function Skills() {
  const skills = [
    { icon: ClipboardList, title: "Project Management", detail: "Primavera P6", tags: ["Scheduling", "Planning"], img: skillPM },
    { icon: PieChart, title: "Data Visualization", detail: "Power BI (Project Management)", tags: ["Dashboards", "KPIs"], img: skillData },
    { icon: DraftingCompass, title: "Engineering Design", detail: "AutoCAD", tags: ["2D Drafting", "Mechanical"], img: projInfra },
    { icon: BadgeCheck, title: "Quality Control", detail: "Documentation & Compliance", tags: ["ISO", "QA/QC"], img: skillQC },
    { icon: Code2, title: "Full Stack Web Developer", detail: "React, Node.js & Modern Web", tags: ["React", "Node.js", "TypeScript"], img: skillWebDev },
  ];
  return (
    <section id="skills" className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title={<>Core <span className="text-gradient-cyan">Engineering Toolkit</span></>}
          subtitle="A blend of design, execution, planning, and analytics tools used across industrial projects."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s) => (
            <div key={s.title} className="card-surface card-hover overflow-hidden flex flex-col">
              {s.img && (
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-background">
                  <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                </div>
              )}
              <div className="p-6">
                <div className="h-12 w-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-4">
                  <s.icon size={22} />
                </div>
                <p className="text-lg font-semibold text-foreground">{s.title}</p>
                <p className="mt-1 text-sm text-gold font-medium">{s.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs rounded-full bg-secondary/80 text-muted-foreground px-2.5 py-1 border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    {
      company: "MARKS RAZMAK INDUSTRIES",
      location: "Peshawar",
      role: "QC Engineer + Production Engineer",
      period: "Current",
      icon: Factory,
      current: true,
      bullets: [
        "Leading quality control across production lines and enforcing compliance standards.",
        "Managing production workflows, throughput optimization, and inspection reporting.",
      ],
    },
    {
      company: "MEHRAN TECHNOCRAFTS",
      location: "Lahore",
      role: "Site Engineer",
      period: "2 Years",
      icon: HardHat,
      bullets: [
        "Managed site operations, execution, and multidisciplinary engineering coordination.",
        "Oversaw safety compliance and delivered project milestones on schedule.",
      ],
    },
    {
      company: "OIL AND GAS LIMITED",
      location: "Lahore",
      role: "Graduate Mechanical Engineer — Documentation & Compliance",
      period: "3 Years",
      icon: Building2,
      bullets: [
        "Handled technical compliance, safety standards, and complete project documentation.",
        "Coordinated with cross-functional teams to maintain audit-ready records.",
      ],
    },
  ];
  return (
    <section id="experience" className="py-20 lg:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Experience"
          title={<>6 Years of <span className="text-gradient-cyan">Diversified Engineering</span></>}
          subtitle="From documentation and compliance to production leadership across industrial environments."
        />
        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-gold/40 to-transparent" />
          <div className="space-y-8">
            {items.map((it) => (
              <div key={it.company} className="relative">
                <div className="absolute -left-[7px] sm:-left-[3px] top-6 h-3 w-3 rounded-full bg-gold ring-4 ring-background" />
                <div className="card-surface card-hover p-6 ml-4 sm:ml-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 shrink-0 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                        <it.icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-lg font-bold text-foreground">{it.company}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin size={12} /> {it.location}
                        </p>
                      </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold border ${it.current ? "bg-primary/15 text-primary border-primary/40" : "bg-gold/15 text-gold border-gold/40"}`}>
                      {it.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-primary">{it.role}</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const items = [
    {
      degree: "Masters in Engineering Management (MS)",
      institution: "UET, Peshawar",
      icon: GraduationCap,
      tags: ["MS", "Engineering Management"],
      accent: "gold" as const,
      img: eduUET,
    },
    {
      degree: "BSc in Mechanical Engineering",
      institution: "UET, Peshawar",
      icon: BookOpen,
      tags: ["BSc", "Mechanical"],
      accent: "cyan" as const,
      img: eduUET,
    },
    {
      degree: "Intermediate — FSc Pre-Engineering",
      institution: "Edwardes College, Peshawar",
      icon: School,
      tags: ["FSc", "Pre-Engineering"],
      accent: "cyan" as const,
      img: eduEdwardes,
    },
    {
      degree: "Matriculation — Pre-Engineering",
      institution: "Cadet College Warsak, Peshawar",
      icon: Shield,
      tags: ["Matric", "Pre-Engineering"],
      accent: "gold" as const,
      img: eduCCW,
    },
  ];
  return (
    <section id="education" className="py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title={<>Academic <span className="text-gradient-cyan">Journey</span></>}
          subtitle="A step-by-step progression through Pakistan's leading engineering institutions."
        />
        <div className="relative">
          <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-gold/40 to-transparent" />
          <div className="space-y-8">
            {items.map((it, i) => (
              <div key={it.degree} className={`relative sm:grid sm:grid-cols-2 sm:gap-8 ${i % 2 === 1 ? "sm:[&>div]:col-start-2" : ""}`}>
                <div className="absolute left-[18px] sm:left-1/2 sm:-translate-x-1/2 top-6 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                <div className="card-surface card-hover p-6 ml-12 sm:ml-0">
                  {it.img && (
                    <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden border-b border-border rounded-t-lg">
                      <img src={it.img} alt={it.institution} loading="lazy" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/85 via-card/20 to-transparent" />
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 rounded-lg bg-secondary border border-border flex items-center justify-center text-primary">
                      <it.icon size={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-bold text-foreground">{it.degree}</p>
                      <p className="text-sm text-muted-foreground">{it.institution}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {it.tags.map((t, ti) => (
                      <span
                        key={t}
                        className={`text-xs rounded-full px-2.5 py-1 border ${
                          (ti + (it.accent === "gold" ? 1 : 0)) % 2 === 0
                            ? "bg-primary/10 text-primary border-primary/40"
                            : "bg-gold/10 text-gold border-gold/40"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { title: "Six Sigma (Yellow Belt)", issuer: "Certified Professional Program", detail: "Process improvement, DMAIC methodology, and defect reduction fundamentals." },
    { title: "NAVTTC (TAKAMOL)", issuer: "National Vocational & Technical Training Commission", detail: "Recognized vocational certification demonstrating technical proficiency." },
  ];
  return (
    <section id="certifications" className="py-20 lg:py-24 bg-card/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title={<>Certifications & <span className="text-gradient-cyan">Training</span></>}
          subtitle="Formal training that reinforces quality, compliance, and process excellence."
        />
        <div className="grid sm:grid-cols-2 gap-6">
          {certs.map((c) => (
            <div key={c.title} className="card-surface card-hover p-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                  <ShieldCheck size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-primary" />
                    <span className="text-xs uppercase tracking-wide text-primary font-semibold">Verified</span>
                  </div>
                  <p className="mt-1 text-lg font-bold text-foreground">{c.title}</p>
                  <p className="text-sm text-gold font-medium">{c.issuer}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{c.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Field Infrastructure Optimization",
      img: projInfra,
      desc: "End-to-end planning and execution of field infrastructure upgrades with improved throughput.",
      tags: ["Primavera P6", "AutoCAD", "Site Ops"],
    },
    {
      title: "Power BI Operations Dashboard",
      img: projPowerBi,
      desc: "Live operations dashboard consolidating KPIs across production, QC, and compliance.",
      tags: ["Power BI", "Analytics", "KPIs"],
    },
    {
      title: "Industrial QC Framework",
      img: projQc,
      desc: "Documented QC framework with inspection checklists, NCR management, and compliance audits.",
      tags: ["QA/QC", "Documentation", "ISO"],
    },
  ];
  return (
    <section id="projects" className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title={<>Engineering & <span className="text-gradient-cyan">Management Projects</span></>}
          subtitle="A snapshot of industrial and data-driven work delivered across roles."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="card-surface card-hover overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-lg font-bold text-foreground">{p.title}</p>
                  <ArrowUpRight className="text-primary shrink-0" size={18} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs rounded-full bg-primary/10 text-primary border border-primary/30 px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return <ContactImpl />;
}

const HR_REVIEWS = [
  {
    name: "Ahmed Raza",
    role: "HR Manager, Marks Razmak Industries",
    rating: 5,
    text: "Ahsan consistently exceeded expectations on the production floor. His command over QC processes and Primavera-driven planning transformed our project turnaround time.",
  },
  {
    name: "Sana Malik",
    role: "HR Business Partner, Mehran Technocrafts",
    rating: 5,
    text: "One of the most reliable site engineers we've worked with. Ahsan's leadership under pressure and impeccable safety record made him a standout hire.",
  },
  {
    name: "Kamran Ali",
    role: "Talent Lead, Oil & Gas Ltd.",
    rating: 5,
    text: "Meticulous with documentation, sharp on compliance, and a genuine team player. Ahsan's audit-ready records set a new benchmark in the department.",
  },
];

function Reviews() {
  const [reviews, setReviews] = useState(HR_REVIEWS);
  const [form, setForm] = useState({ name: "", role: "", rating: 5, text: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setReviews([
      { name: form.name.slice(0, 60), role: form.role.slice(0, 80) || "Visitor", rating: form.rating, text: form.text.slice(0, 500) },
      ...reviews,
    ]);
    setForm({ name: "", role: "", rating: 5, text: "" });
  };

  return (
    <section id="reviews" className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Reviews & Testimonials"
          title={<>What <span className="text-gradient-cyan">HR & Colleagues</span> Say</>}
          subtitle="Feedback from HR leads and hiring managers I've worked with — plus space for you to leave your own review."
        />
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {reviews.map((r, idx) => (
            <div key={`${r.name}-${idx}`} className="card-surface card-hover p-6 flex flex-col">
              <Quote className="text-primary/70 mb-3" size={26} />
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{r.text}"</p>
              <div className="mt-4 flex items-center gap-0.5 text-gold">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold">
                  {r.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{r.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="card-surface p-6 sm:p-8">
          <p className="text-lg font-bold text-foreground">Leave a Review</p>
          <p className="text-sm text-muted-foreground mt-1">Share your feedback — it appears instantly below.</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <label htmlFor="review-name" className="sr-only">Your name</label>
            <input
              id="review-name"
              required
              maxLength={60}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            />
            <label htmlFor="review-role" className="sr-only">Your role or company</label>
            <input
              id="review-role"
              maxLength={80}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Your role / company (optional)"
              className="rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">Rating:</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setForm({ ...form, rating: n })}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                className="text-gold"
              >
                <Star size={20} fill={n <= form.rating ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
          <label htmlFor="review-text" className="sr-only">Review comment</label>
          <textarea
            id="review-text"
            required
            maxLength={500}
            rows={4}
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            placeholder="Write your comment…"
            className="mt-4 w-full rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary resize-none"
          />
          <button
            type="submit"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:opacity-90 transition"
          >
            <Send size={16} /> Post Review
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactImpl() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<null | "sent">(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:Ahsanmubarak0@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-card/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={<>Let's <span className="text-gradient-cyan">Build Together</span></>}
          subtitle="Open to full-time roles, consulting engagements, and industrial project collaboration."
        />
        <form onSubmit={submit} className="card-surface p-6 sm:p-8 space-y-4">
          <div>
            <label htmlFor="contact-name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Name</label>
            <input
              id="contact-name"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Email</label>
            <input
              id="contact-email"
              required
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Message</label>
            <textarea
              id="contact-message"
              required
              maxLength={1000}
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-lg bg-background/60 border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition resize-none"
              placeholder="Tell me about your project…"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:opacity-90 transition shadow-[0_10px_30px_-10px] shadow-primary/60"
          >
            <Send size={16} /> Send Message
          </button>
          {status === "sent" && (
            <p className="text-xs text-gold">Opening your mail client…</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="text-foreground">Engr. M. Ahsan Mubarak</span>
            <span className="h-2 w-2 rounded-full bg-primary" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Mechanical Engineer & Engineering Manager delivering quality, compliance, and data-driven results.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <SocialLink href={SOCIALS.linkedin} label="LinkedIn" Icon={Linkedin} color="#0A66C2" />
            <SocialLink href={SOCIALS.whatsapp} label="WhatsApp" Icon={MessageCircle} color="#25D366" />
            <SocialLink href={SOCIALS.instagram} label="Instagram" Icon={Instagram} color="#E1306C" />
            <SocialLink href={SOCIALS.facebook} label="Facebook" Icon={Facebook} color="#1877F2" />
            <SocialLink href={SOCIALS.email} label="Email" Icon={Mail} color="#EA4335" />
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-primary">{n.footerLabel}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground mb-4">Get in Touch</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail size={16} className="text-primary" /> Ahsanmubarak0@gmail.com</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-primary" /> 0313 969 0996</li>
            <li className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> Peshawar, Pakistan</li>
            <li className="flex items-center gap-2"><Briefcase size={16} className="text-primary" /> Open to opportunities</li>
            <li className="flex items-center gap-2"><FileText size={16} className="text-primary" /> Resume available on request</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-muted-foreground flex flex-wrap items-center justify-center gap-2">
          <Cog size={14} className="text-primary" />
          © 2026 Engr. M. Ahsan Mubarak. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
