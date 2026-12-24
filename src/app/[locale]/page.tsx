"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Clapperboard,
  Film,
  FolderOpen,
  Languages,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";

const copy = {
  ar: {
    eyebrow: "مساحة الإنتاج السينمائي",
    title: "كل لقطة تبدأ برؤية.",
    subtitle: "من الفكرة إلى المشهد النهائي — خط إنتاج إبداعي يحافظ على هويتك واستمرارية عالمك.",
    create: "إنشاء مشروع",
    projects: "المشاريع",
    assets: "مكتبة الأصول",
    script: "استوديو السيناريو",
    continuity: "الاستمرارية",
    approval: "الإنسان صاحب القرار",
    approvalText: "يقترح الذكاء الاصطناعي، ويتحقق النظام، وأنت تعتمد النتيجة.",
    emptyTitle: "هنا تبدأ حكايتك الأولى",
    emptyText: "أنشئ مشروعك السينمائي الأول لتنظيم السيناريو والشخصيات والمواقع واللقطات والأصول في مساحة واحدة.",
    newProject: "مشروع جديد",
    status: "المرحلة التأسيسية · 01",
    language: "English",
  },
  en: {
    eyebrow: "CINEMATIC PRODUCTION WORKSPACE",
    title: "Every frame starts with a vision.",
    subtitle: "From the first idea to the final scene — a creative pipeline built to protect your identity and continuity.",
    create: "Create project",
    projects: "Projects",
    assets: "Asset library",
    script: "Script studio",
    continuity: "Continuity",
    approval: "Human direction, always",
    approvalText: "AI proposes. The system validates. You review and approve.",
    emptyTitle: "Your first story starts here",
    emptyText: "Create your first film project to organize scripts, characters, locations, shots, and assets in one place.",
    newProject: "New project",
    status: "FOUNDATION · 01",
    language: "العربية",
  },
};

export default function StudioHomePage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale === "en" ? "en" : "ar";
  const t = copy[locale];
  const isArabic = locale === "ar";

  return (
    <main className="studio-shell">
      <header className="topbar">
        <Link className="brand" href={`/${locale}`} aria-label="MOUAAD AI FILM STUDIO home">
          <span className="brand-mark"><Clapperboard size={21} /></span>
          <span className="brand-name">MOUAAD <b>FILM STUDIO</b></span>
        </Link>
        <div className="topbar-actions">
          <span className="phase-label">{t.status}</span>
          <Link className="language-switch" href={isArabic ? "/en" : "/ar"} aria-label="Switch language">
            <Languages size={16} />
            {t.language}
          </Link>
          <button className="icon-button" aria-label="Settings (coming soon)" type="button" disabled><Settings2 size={18} /></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <button className="primary-button" type="button" disabled aria-disabled="true" title="Project creation is part of the next implementation step">
            <Plus size={18} />
            {t.create}
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-glow" />
          <div className="lens"><div className="lens-core" /></div>
          <div className="hero-art-caption"><span>01 / VISION</span><span>DIRECT YOUR WORLD</span></div>
        </div>
      </section>

      <nav className="workspace-nav" aria-label="Workspace">
        <a className="nav-item active" href="#projects"><FolderOpen size={17} />{t.projects}</a>
        <span className="nav-item" aria-disabled="true"><Film size={17} />{t.assets}</span>
        <span className="nav-item" aria-disabled="true"><WandSparkles size={17} />{t.script}</span>
        <span className="nav-item" aria-disabled="true"><ShieldCheck size={17} />{t.continuity}</span>
      </nav>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <span className="section-kicker">YOUR WORKSPACE</span>
            <h2>{t.projects}</h2>
          </div>
          <span className="project-count">0 PROJECTS</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon"><Sparkles size={25} /></div>
          <h3>{t.emptyTitle}</h3>
          <p>{t.emptyText}</p>
          <button className="secondary-button" type="button" disabled aria-disabled="true" title="Project creation is part of the next implementation step"><Plus size={17} />{t.newProject}</button>
        </div>
      </section>

      <footer className="trust-footer">
        <div className="trust-icon"><ShieldCheck size={18} /></div>
        <div><strong>{t.approval}</strong><span>{t.approvalText}</span></div>
        <span className="footer-version">MOUAAD AI FILM STUDIO <i>•</i> MVP</span>
      </footer>
    </main>
  );
}
