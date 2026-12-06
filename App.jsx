import React from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { Routes, Route, Link, useLocation } from 'react-router';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Server,
  Layers,
  Command,
  Search,
  X,
  FileText,
  Download,
  Check,
  Sparkles,
  Zap,
  Globe,
  Shield,
  MapPin,
  ExternalLink,
  Code2,
  Box,
  Compass,
  CheckCircle2,
  Cpu,
  Database,
  Terminal,
  Activity,
  ShoppingCart,
  Utensils,
  CreditCard,
  Quote,
  TrendingUp,
  ArrowRight,
  Star,
  BadgeCheck,
  MessageSquareQuote
} from 'lucide-react';
import profileImg from './semmozhi.jpeg';
import profileWebp from './semmozhi.webp';
import JourneyPage from './JourneyPage.jsx';
import LessonsPage from './LessonsPage.jsx';
import { usePageMetadata } from './seo.js';

// --- Interactive 3D Tilt Component ---

const TiltCard3D = ({ children, className = "", onClick, ...props }) => {
  const cardRef = React.useRef(null);
  const rectRef = React.useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-9deg", "9deg"]);

  const [isHovered, setIsHovered] = React.useState(false);
  const [glarePos, setGlarePos] = React.useState({ x: 50, y: 50 });

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e) => {
    const rect = rectRef.current;
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;

    x.set(xPct);
    y.set(yPct);

    setGlarePos({
      x: (mouseX / rect.width) * 100,
      y: (mouseY / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rectRef.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative rounded-3xl glass-card-3d overflow-hidden ${className}`}
        {...props}
      >
        {/* Dynamic Specular Light Sweep */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10"
          style={{
            opacity: isHovered ? 0.35 : 0,
            background: `radial-gradient(circle 340px at ${glarePos.x}% ${glarePos.y}%, rgba(249, 170, 173, 0.35), transparent 70%)`,
          }}
        />

        {/* Inner Content with 3D Pop */}
        <div style={{ transform: "translateZ(25px)", transformStyle: "preserve-3d" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};

// --- Custom Hooks ---

const useActiveSection = (sectionIds) => {
  const [active, setActive] = React.useState(sectionIds[0]);

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: '-25% 0px -55% 0px' });

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
};

// --- Atmospheric 3D Lighting ---

const AtmosphericBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  React.useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Velvet Wine Core Nebula */}
      <div className="absolute -top-[20%] left-[10%] w-[55vw] h-[55vw] rounded-full bg-[#462037]/25 blur-[160px]" />
      
      {/* Rich Ruby Lateral Accent */}
      <div className="absolute top-[35%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-[#683A46]/20 blur-[170px]" />
      
      {/* Deep Obsidian Noir Floor */}
      <div className="absolute -bottom-[20%] left-[25%] w-[45vw] h-[45vw] rounded-full bg-[#2A1522]/25 blur-[160px]" />

      {/* Cursor-Interactive Fluid Light Orb */}
      <motion.div
        className="absolute w-[35vw] h-[35vw] rounded-full bg-[#A1525F]/12 blur-[140px] -translate-x-1/2 -translate-y-1/2"
        style={{ left: springX, top: springY }}
      />
    </div>
  );
};

// --- Typography & Subcomponents ---

const SectionHeader = ({ number, title, subtitle }) => (
  <div className="mb-14 border-b border-[var(--border-subtle)] pb-6">
    <div className="flex items-center gap-3 mb-2">
      <span className="font-mono text-xs font-bold text-[var(--accent-ruby)] tracking-widest uppercase">
        {number}
      </span>
      <div className="w-6 h-px bg-[var(--accent-ruby)]" />
      <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
        {subtitle}
      </span>
    </div>
    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
      {title}
    </h2>
  </div>
);

const LuxuryButton = ({ children, href, to, onClick, icon: Icon, primary = false, className = "" }) => {
  const content = (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-mono text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
        primary
          ? 'bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white shadow-wine-md hover:shadow-wine-lg border border-white/10'
          : 'bg-[#1C1324]/80 border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-primary)] hover:bg-[#261A2E] shadow-sm'
      } ${className}`}
    >
      {Icon && <Icon size={14} className={primary ? "text-white" : "text-[var(--accent-ruby)]"} />}
      <span>{children}</span>
    </motion.div>
  );

  if (to) {
    return <Link to={to}>{content}</Link>;
  }

  if (href) {
    const isExt = href.startsWith('http') || href.startsWith('mailto');
    return (
      <a href={href} target={isExt ? "_blank" : undefined} rel={isExt ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return <button onClick={onClick} type="button">{content}</button>;
};

// --- Navigation ---

const Navigation = ({ activeSection, onOpenResume }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const navItems = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'ventures', label: 'EKSISAI', href: '#ventures' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'journey', label: 'Journey', href: '#journey' },
    { id: 'lessons', label: 'Lessons', href: '#lessons' },
    { id: 'testimonials', label: 'Testimonials', href: '#testimonials' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-4 shadow-[0_15px_40px_rgba(0,0,0,0.85)]' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand: Semmozhiyan NS */}
        <a href="#about" className="flex items-center gap-3.5 group">
          {/* <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--accent-wine)] to-[var(--accent-ruby)] flex items-center justify-center text-white shadow-wine-sm border border-white/10 group-hover:scale-105 transition-transform duration-300">
            <span className="font-serif font-black text-sm tracking-wider">S</span>
          </div> */}
          <div className="flex flex-col">
            <span className="font-serif font-bold text-base sm:text-lg tracking-wide text-[var(--text-primary)] group-hover:gradient-text transition-all">
              Semmozhiyan NS
            </span>
            <span className="font-mono text-[9px] tracking-widest text-[var(--text-secondary)] uppercase">
              SRE · Founder &amp; CEO, EKSISAI
            </span>
          </div>
        </a>

        {/* Minimalist Nav Links */}
        <nav className="hidden md:flex items-center gap-1 max-w-full overflow-x-auto bg-[#1C1324]/70 px-4 py-2 rounded-full border border-[var(--border-subtle)] backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative shrink-0 whitespace-nowrap px-4 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-all duration-300 rounded-full ${
                  isActive ? 'text-white font-semibold' : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="luxuryNavPill"
                    className="absolute inset-0 bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] rounded-full -z-10 shadow-wine-sm"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenResume}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-primary)] font-mono text-xs font-semibold transition-all duration-300 shadow-sm"
          >
            <FileText size={13} className="text-[var(--accent-ruby)]" />
            <span>RESUME</span>
          </motion.button>
        </div>

      </div>
    </motion.header>
  );
};

// --- Hero Section (Haute-Luxury Editorial 3D) ---

const Hero = ({ onOpenResume }) => {
  const focusAreas = [
    'Site Reliability Engineering',
    'DevOps',
    'Full-Stack Development',
    'CI/CD Automation',
    'Observability',
    'Cloud Infrastructure'
  ];

  return (
    <section id="about" className="relative pt-36 pb-28 md:pt-48 md:pb-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Discrete Role Tag */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--accent-wine)]/20 border border-[var(--border-wine)] text-xs font-mono text-[var(--accent-vibrant)] mb-8 shadow-wine-sm">
                <Sparkles size={12} className="text-[var(--accent-ruby)]" />
                <span>SITE RELIABILITY ENGINEER · FOUNDER &amp; CEO OF EKSISAI</span>
              </div>

              {/* Grand Editorial Headline */}
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
                <span>Building </span>
                <span className="gradient-text italic font-normal">Reliable </span>
                <span>Software.</span>
                <br />
                <span>Engineering for Scale.</span>
              </h1>

              {/* Lead Text */}
              <p className="text-[var(--text-primary)] text-base sm:text-lg leading-relaxed max-w-xl font-medium mb-4">
                Site Reliability Engineer. Founder &amp; CEO of EKSISAI. Based in Coimbatore, Tamil Nadu, India.
              </p>

              {/* Narrative Paragraphs */}
              <div className="space-y-4 text-sm text-[var(--text-secondary)] font-light leading-relaxed max-w-xl">
                <p>
                  I'm Semmozhiyan NS, a Site Reliability Engineer and the Founder &amp; CEO of EKSISAI. I build and work on software systems, infrastructure, automation and digital products.
                </p>
                <p>
                  My experience spans full-stack development, backend engineering, cloud infrastructure, CI/CD automation, monitoring, and production troubleshooting. I enjoy turning complex technical challenges into practical, scalable solutions.
                </p>
                <p>
                  Currently, I'm working at <strong className="text-[var(--text-primary)] font-semibold">NexGenAds Technologies Pvt. Ltd.</strong> as a Site Reliability Engineer, contributing to projects across digital ordering, CRM, and point-of-sale systems while continuing to build and refine my own products.
                </p>
              </div>
            </motion.div>

            {/* Focus Areas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 rounded-3xl glass-card-3d border-l-4 border-l-[var(--accent-ruby)] space-y-3"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                Core Focus Areas
              </div>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3.5 py-1.5 rounded-full bg-[#140E1C]/70 border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <LuxuryButton href="#projects" primary icon={ArrowUpRight}>
                Explore My Work
              </LuxuryButton>
              <LuxuryButton href="https://eksisai.in" icon={ExternalLink}>
                Explore EKSISAI
              </LuxuryButton>
              
              <div className="flex items-center gap-2 pl-2">
                <motion.a
                  whileHover={{ y: -2 }}
                  href="https://github.com/semmozhiyan-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-secondary)] hover:text-white transition-all shadow-sm"
                  title="GitHub"
                >
                  <Github size={16} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="https://www.linkedin.com/in/semmozhiyan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-secondary)] hover:text-white transition-all shadow-sm"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="mailto:semmozhiyan40@gmail.com"
                  className="p-3.5 rounded-2xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-secondary)] hover:text-white transition-all shadow-sm"
                  title="Email"
                >
                  <Mail size={16} />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* 3D Interactive Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm"
            >
              <TiltCard3D className="shadow-card-3d">
                {/* Image Container */}
                <div className="relative rounded-[22px] overflow-hidden bg-[#160F1E] aspect-[3/4]">
                  <picture>
                    <source srcSet={profileWebp} type="image/webp" />
                    <img
                      src={profileImg}
                      alt="Semmozhiyan NS — Site Reliability Engineer and Founder & CEO of EKSISAI"
                      width="720"
                      height="960"
                      fetchpriority="high"
                      loading="eager"
                      decoding="async"
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://github.com/semmozhiyan-dev.png"; }}
                      className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[0.92] hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </picture>
                  
                  {/* Subtle Gradient Veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140E1C] via-[#140E1C]/20 to-transparent opacity-85" />

                  {/* Top Location Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#140E1C]/85 border border-white/10 backdrop-blur-md">
                    <MapPin size={11} className="text-[var(--accent-ruby)]" />
                    <span className="font-mono text-[10px] text-[var(--text-primary)]">India · IST</span>
                  </div>

                  {/* Bottom Operational Plaque */}
                  <div className="absolute bottom-4 inset-x-4 p-5 rounded-2xl bg-[#1C1324]/90 border border-[var(--border-wine)] backdrop-blur-xl shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)] block">
                          Current Role
                        </span>
                        <div className="font-serif font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-ruby)] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-ruby)]" />
                          </span>
                          NexGenAds Technologies
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)] block">
                          Role
                        </span>
                        <span className="font-mono text-xs font-bold text-[var(--accent-vibrant)]">
                          SRE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard3D>

              <div className="mt-5 text-center font-mono text-[11px] text-[var(--text-muted)]">
                Site Reliability Engineer · Founder &amp; CEO of EKSISAI
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

const FounderVentures = () => (
  <section id="ventures" className="py-28 border-b border-[var(--border-subtle)] relative">
    <div className="max-w-6xl mx-auto px-6">
      <SectionHeader
        number="00"
        subtitle="Independent Brand & Product Work"
        title="Founder & Ventures"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <TiltCard3D className="p-8 sm:p-10 border border-[var(--border-wine)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-[10px] uppercase tracking-wider mb-4">
                Founder &amp; CEO
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-4">
                EKSISAI
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light mb-3 max-w-2xl">
                EKSISAI is an independently operated technology solutions and software products brand founded and operated by Semmozhiyan NS.
              </p>
              <p className="text-xs text-[var(--text-muted)] font-light max-w-2xl">
                Currently operated by Semmozhiyan NS as an individual.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="https://eksisai.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1C1324]/80 border border-[var(--border-subtle)] hover:border-[var(--border-wine)] transition-all text-xs font-mono text-[var(--text-primary)]"
              >
                <span>Visit EKSISAI</span>
                <ExternalLink size={14} className="text-[var(--accent-ruby)]" />
              </a>
              <a
                href="https://www.linkedin.com/company/eksisai/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1C1324]/80 border border-[var(--border-subtle)] hover:border-[var(--border-wine)] transition-all text-xs font-mono text-[var(--text-primary)]"
              >
                <span>Company LinkedIn</span>
                <ExternalLink size={14} className="text-[var(--accent-ruby)]" />
              </a>
              <a
                href="https://www.linkedin.com/in/semmozhiyan/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1C1324]/80 border border-[var(--border-subtle)] hover:border-[var(--border-wine)] transition-all text-xs font-mono text-[var(--text-primary)]"
              >
                <span>Semmozhiyan on LinkedIn</span>
                <ExternalLink size={14} className="text-[var(--accent-ruby)]" />
              </a>
            </div>
          </div>
        </TiltCard3D>
      </motion.div>
    </div>
  </section>
);

// --- Professional Experience Section ---

const ProfessionalExperience = () => {
  const responsibilities = [
    'Support the reliability and operational stability of web applications and backend services.',
    'Work with deployment pipelines, infrastructure configuration, and application environments.',
    'Monitor application health, investigate issues, and troubleshoot service failures.',
    'Collaborate with development teams to improve deployment consistency and production readiness.',
    'Contribute to performance optimization, incident investigation, and operational improvements.'
  ];

  const tools = [
    'Docker',
    'Kubernetes',
    'Jenkins',
    'Prometheus',
    'Grafana',
    'NGINX',
    'Linux',
    'AWS'
  ];

  const companyProjects = [
    {
      title: '1Grow',
      badge: 'DIGITAL MENU & ORDERING',
      desc: 'A digital menu and customer ordering platform designed to help hospitality businesses present menus online and streamline the ordering experience.',
      focus: 'Reliability, deployment, application monitoring, and troubleshooting, based on actual contributions.',
      icon: Utensils
    },
    {
      title: 'CRM Platform',
      badge: 'BUSINESS OPERATIONS',
      desc: 'A customer relationship management platform designed to centralize customer information, support business workflows, and improve operational visibility.',
      focus: 'Service health, deployment operations, backups, monitoring, and incident troubleshooting where applicable.',
      icon: Database
    },
    {
      title: 'MultiMenu POS',
      badge: 'POINT OF SALE & INVENTORY',
      desc: 'A point-of-sale system designed to support billing, inventory operations, order processing, and day-to-day restaurant workflows.',
      focus: 'End-to-end verification, backend and frontend troubleshooting, service reliability, and deployment support.',
      icon: CreditCard
    }
  ];

  return (
    <section id="experience" className="py-28 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="01"
          subtitle="Work History & Roles"
          title="Professional Experience"
        />

        {/* Company Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <TiltCard3D className="p-8 sm:p-10 border border-[var(--border-wine)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-[10px] uppercase tracking-wider mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)] animate-pulse" />
                  Current Role · 2026
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  Site Reliability Engineer
                </h3>
                <span className="font-mono text-sm text-[var(--accent-vibrant)] font-semibold">
                  NexGenAds Technologies Pvt. Ltd.
                </span>
              </div>
              <div className="text-left md:text-right">
                <span className="font-mono text-xs text-[var(--text-muted)] block">Focus</span>
                <span className="text-xs text-[var(--text-secondary)] font-medium">
                  Reliability · Deployments · Monitoring
                </span>
              </div>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light mb-8 max-w-3xl">
              Working on web applications and business-critical systems with a focus on system reliability, deployment workflows, monitoring, and operational efficiency.
            </p>

            {/* Key Responsibilities */}
            <div className="mb-8">
              <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-4">
                Key Responsibilities
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-[var(--text-secondary)] font-light leading-relaxed">
                    <CheckCircle2 size={15} className="text-[var(--accent-ruby)] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools Utilized */}
            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-3">
                Core Tooling & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-lg bg-[#140E1C]/80 border border-white/10 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            {
              label: 'Previous Internship',
              title: 'Software Engineer Intern',
              org: 'NexGenAds Technologies Pvt. Ltd.',
              meta: 'June–July 2026 · completed internship',
            },
            {
              label: 'Founder & CEO',
              title: 'EKSISAI',
              org: 'Independently operated technology solutions and software products brand',
              meta: 'Founded and operated by Semmozhiyan NS',
              href: 'https://eksisai.in',
            },
            {
              label: 'Education',
              title: 'B.E. Computer Science & Engineering',
              org: 'PPG Institute of Technology',
              meta: 'Ongoing · expected 2027',
            },
          ].map((item, i) => {
            const Wrapper = item.href ? 'a' : 'div';
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <Wrapper
                  {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="block h-full"
                >
                  <TiltCard3D className="p-6 h-full">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--accent-vibrant)]">
                      {item.label}
                    </span>
                    <h4 className="font-serif text-base font-bold text-[var(--text-primary)] mt-3 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] font-light leading-relaxed mb-3">
                      {item.org}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">
                      {item.meta}
                    </p>
                  </TiltCard3D>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>

        {/* Professional Projects at NexGenAds */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ruby)]" />
            <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
              Professional Projects at NexGenAds
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {companyProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard3D className="p-8 h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-2xl bg-[var(--accent-wine)]/25 border border-[var(--border-wine)] text-[var(--accent-vibrant)] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <p.icon size={18} />
                      </div>
                      <span className="font-mono text-[9px] text-[var(--accent-ruby)] font-bold tracking-widest uppercase">
                        {p.badge}
                      </span>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-[var(--text-primary)] mb-3 group-hover:gradient-text transition-all">
                      {p.title}
                    </h4>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-light mb-6">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider block mb-1">
                      Contribution Focus
                    </span>
                    <p className="text-[11px] text-[var(--text-secondary)] font-light leading-relaxed">
                      {p.focus}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Personal Projects Section ---

const PersonalProjects = () => {
  const projects = [
    {
      title: 'Foodela',
      badge: 'FOOD ORDERING PLATFORM',
      desc: 'A food ordering application built with a modern frontend and backend architecture to deliver a responsive browsing and ordering experience.',
      stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Spring Boot', 'PostgreSQL'],
      links: {
        demo: null,
        code: 'https://github.com/semmozhiyan-dev/Foodela',
        caseStudy: null
      },
      icon: Utensils
    },
    {
      title: 'Vendora',
      badge: 'FULL-STACK E-COMMERCE',
      desc: 'A full-stack e-commerce platform featuring product discovery, user authentication, shopping carts, order management, and payment integration.',
      stack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Razorpay'],
      links: {
        demo: null,
        code: 'https://github.com/semmozhiyan-dev/Vendora',
        caseStudy: null
      },
      icon: ShoppingCart
    },
    {
      title: 'Orivex',
      badge: 'SUBSCRIPTION & REVENUE MANAGEMENT',
      status: 'In Development',
      desc: 'A subscription management platform designed around recurring billing, payment workflows, tenant administration, and revenue operations.',
      stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'Jenkins', 'Prometheus', 'Grafana'],
      links: {
        demo: null,
        code: null,
        caseStudy: null
      },
      icon: CreditCard
    }
  ];

  return (
    <section id="projects" className="py-28 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="02"
          subtitle="Independent Software Products"
          title="Personal Projects & Products"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <TiltCard3D className="p-8 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-wine)]/25 border border-[var(--border-wine)] text-[var(--accent-vibrant)] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <p.icon size={18} />
                    </div>
                    {p.status ? (
                      <span className="font-mono text-[9px] px-2.5 py-1 rounded-full bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-bold tracking-widest uppercase">
                        {p.status}
                      </span>
                    ) : (
                      <span className="font-mono text-[9px] text-[var(--accent-ruby)] font-bold tracking-widest uppercase">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:gradient-text transition-all">
                    {p.title}
                  </h3>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-light mb-6">
                    {p.desc}
                  </p>

                  <div className="mb-6">
                    <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider block mb-2">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#140E1C]/70 border border-white/5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {p.links.demo && (
                      <a
                        href={p.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-vibrant)] hover:text-white font-semibold transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {p.links.code && (
                      <a
                        href={p.links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-white transition-colors"
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                  {p.status && (
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      Active Build
                    </span>
                  )}
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- The Journey Homepage Preview Section ---

const JourneyPreview = () => {
  const quotes = [
    {
      num: '01',
      category: 'THE JOURNEY',
      quote: 'I am not building a career just to reach a destination. I am building the skills to choose my own destination.'
    },
    {
      num: '02',
      category: 'MONEY & FREEDOM',
      quote: 'Money is not the finish line. It is one of the tools that gives me the freedom to choose what comes next.'
    },
    {
      num: '03',
      category: 'ENTREPRENEURSHIP',
      quote: 'One day, I want to stop asking whether an idea is possible and have the experience, resources, and courage to build it.'
    },
    {
      num: '04',
      category: 'DISCIPLINE',
      quote: 'The future I want is being built by the decisions I make when nobody is watching.'
    }
  ];

  return (
    <section id="journey" className="py-28 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="03"
          subtitle="Engineering, Growth & Independent Product Building"
          title="The Journey"
        />

        {/* Journey Lead Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <TiltCard3D className="p-8 sm:p-12 border border-[var(--border-wine)] shadow-wine-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-wine)]/25 border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-[10px] uppercase tracking-wider">
                  <Sparkles size={11} className="text-[var(--accent-ruby)]" />
                  <span>A PERSONAL STORY · AN EVOLVING PRACTICE</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)] leading-snug">
                  Learn First. Build Reliably. Grow Independently.
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
                  My path has moved from learning software engineering to working as a Site Reliability Engineer and founding EKSISAI, an independently operated technology solutions and software products brand. I continue to build experience in reliable systems, real business problems, and sustainable product work.
                </p>

                <div className="pt-2">
                  <Link
                    to="/journey"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white font-mono text-xs font-bold tracking-widest uppercase shadow-wine-md hover:shadow-wine-lg transition-all"
                  >
                    <span>Read the Full Journey</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl bg-[#140E1C]/70 border border-white/5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  Walkthrough Chapters
                </span>
                <ul className="space-y-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>01. The Beginning</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>02. Learning to Build</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>03. Systems Behind Software</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>04. Long-Term Vision</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>05. Why Money Matters</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>06. Definition of Success</span>
                  </li>
                </ul>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* 4 Quotes Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ruby)]" />
              <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                Guiding Philosophies & Mottos
              </h3>
            </div>
            <Link
              to="/journey"
              className="font-mono text-xs text-[var(--accent-vibrant)] hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Explore all principles</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quotes.map((q, i) => (
              <motion.div
                key={q.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <TiltCard3D className="p-8 h-full flex flex-col justify-between group shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--accent-ruby)]">
                          {q.num}
                        </span>
                        <span className="text-[var(--text-muted)]">/</span>
                        <span className="font-mono text-[9px] text-[var(--text-muted)] uppercase tracking-widest">
                          {q.category}
                        </span>
                      </div>
                      <Quote size={16} className="text-[var(--accent-ruby)]/40" />
                    </div>

                    <blockquote className="font-serif text-base sm:text-lg text-[var(--text-primary)] leading-relaxed italic group-hover:gradient-text transition-all">
                      “{q.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)]">
                    Original personal motto · Semmozhiyan
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Lessons Life Taught Me Homepage Preview Section ---

const LessonsPreview = () => {
  const highlights = [
    {
      num: '01',
      title: 'Patience',
      subtitle: 'Not Everything Happens on My Timeline',
      quote: 'I cannot control how quickly every result arrives, but I can control the quality of the effort I bring today.'
    },
    {
      num: '02',
      title: 'Failure',
      subtitle: 'A Result Is Not My Identity',
      quote: 'Failure can be expensive, but repeating it without learning is even more expensive.'
    },
    {
      num: '04',
      title: 'Consistency',
      subtitle: 'Small Actions Compound',
      quote: 'My future is influenced not only by my biggest decisions, but also by the small ones I repeat.'
    }
  ];

  return (
    <section id="lessons" className="py-28 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="04"
          subtitle="Experiential Wisdom & Reflections"
          title="Lessons Life Taught Me"
        />

        {/* Lead Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <TiltCard3D className="p-8 sm:p-12 border border-[var(--border-wine)] shadow-wine-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-wine)]/25 border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-[10px] uppercase tracking-wider">
                  <Sparkles size={11} className="text-[var(--accent-ruby)]" />
                  <span>REFLECTIONS ON GROWTH, PATIENCE & PURPOSE</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)] leading-snug">
                  Some lessons are learned through success. Others change you through experience.
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
                  Life doesn't always teach its most important lessons through achievements or advice. Sometimes, the lessons come from waiting longer than expected, making the wrong decision, or realizing that the way I once viewed the world was incomplete. I'm not writing these lessons because I have everything figured out. I'm writing them because I'm still learning.
                </p>

                <div className="pt-2">
                  <Link
                    to="/lessons"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white font-mono text-xs font-bold tracking-widest uppercase shadow-wine-md hover:shadow-wine-lg transition-all"
                  >
                    <span>Explore All 8 Life Lessons</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl bg-[#140E1C]/70 border border-white/5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  The Eight Chapters
                </span>
                <ul className="space-y-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>01. Patience & Timeline</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>02. Failure & Identity</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>03. Trust & Character</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>04. Consistency & Habits</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>05. Curating Your Circle</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>06. Embracing Uncertainty</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>07. Money as a Tool</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                    <span>08. Self-Respect & Growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* 3 Spotlight Cards Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ruby)]" />
              <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                Core Realizations
              </h3>
            </div>
            <Link
              to="/lessons"
              className="font-mono text-xs text-[var(--accent-vibrant)] hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Read all 8 chapters</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <TiltCard3D className="p-8 h-full flex flex-col justify-between group shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--accent-ruby)]">
                          LESSON {h.num}
                        </span>
                      </div>
                      <Quote size={16} className="text-[var(--accent-ruby)]/40" />
                    </div>

                    <h4 className="font-serif text-xl font-bold text-[var(--text-primary)] mb-1">
                      {h.title}
                    </h4>
                    <p className="font-mono text-xs text-[var(--text-muted)] mb-5">
                      {h.subtitle}
                    </p>

                    <blockquote className="font-serif text-sm text-[var(--text-primary)] leading-relaxed italic group-hover:gradient-text transition-all">
                      “{h.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <Link
                      to="/lessons"
                      className="font-mono text-xs text-[var(--accent-ruby)] group-hover:text-[var(--accent-vibrant)] flex items-center gap-1.5 transition-colors font-semibold"
                    >
                      <span>Read chapter</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Testimonials Section (Live — Google Sheets backed) ---

/**
 * Deployed Google Apps Script Web App URL.
 * Either set VITE_TESTIMONIALS_API in .env (or Vercel env vars), or paste the
 * URL below. Deployment steps live in apps-script/Code.gs.
 */
const TESTIMONIALS_API =
  (import.meta.env && import.meta.env.VITE_TESTIMONIALS_API) ||
  'https://script.google.com/macros/s/AKfycbzrAYFJ2GbilzaYjWQWorsJ-ZC_DEbdJbEEJrpjLhjruraVuaXX60IXX2l-Az3YJJRa/exec';

const testimonialsApiReady = () =>
  /^https:\/\//i.test(TESTIMONIALS_API) && !/^PASTE_/i.test(TESTIMONIALS_API);

/**
 * Apps Script answers with an HTML error page instead of JSON when the
 * deployment is stale, the script has no entry point, or the first run still
 * needs owner authorisation. Decode those cases into something actionable.
 */
const serviceError = (message) => {
  const error = new Error(message);
  error.fatal = true;
  return error;
};

const readApiResponse = async (response) => {
  const body = await response.text();
  let data = null;
  try {
    data = JSON.parse(body);
  } catch {
    data = null;
  }
  if (!data) {
    if (/Script function not found/i.test(body)) {
      throw serviceError(
        'The testimonial script is deployed but has no doGet function. Open the Apps Script editor, paste apps-script/Code.gs, then Deploy > Manage deployments > New version.'
      );
    }
    if (/Sign in|accounts\.google\.com/i.test(body)) {
      throw serviceError(
        'The testimonial script needs one owner sign-in to start. Open the endpoint URL in a browser signed in as the sheet owner, then reload.'
      );
    }
    throw serviceError('The testimonial service did not return valid JSON.');
  }
  if (!data.ok) throw serviceError(data.error || 'Testimonial service returned an error.');
  return data;
};

const withRetry = async (fn, attempts = 3) => {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      // Configuration problems never resolve themselves, so do not burn retries on them.
      if (error && error.fatal) throw error;
      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
      }
    }
  }
  throw lastError;
};

const fetchTestimonials = async () => {
  const response = await fetch(`${TESTIMONIALS_API}?t=${Date.now()}`, {
    method: 'GET',
    redirect: 'follow',
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) throw new Error('Could not reach the testimonial service.');
  const data = await readApiResponse(response);
  return Array.isArray(data.testimonials) ? data.testimonials : [];
};

const submitTestimonial = async (payload) => {
  const response = await fetch(TESTIMONIALS_API, {
    method: 'POST',
    redirect: 'follow',
    // text/plain avoids a CORS preflight, which Apps Script cannot answer.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  const data = await readApiResponse(response);
  return data;
};

const formatTestimonialDate = (value) => {
  if (!value) return '';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const Testimonials = () => {
  const [testimonials, setTestimonials] = React.useState([]);
  const [status, setStatus] = React.useState('loading');
  const [statusMessage, setStatusMessage] = React.useState('');
  const [form, setForm] = React.useState({ name: '', role: '', company: '', rating: 5, feedback: '', website: '' });
  const [formState, setFormState] = React.useState({ status: 'idle', message: '' });
  const openedAt = React.useRef(Date.now());

  const load = React.useCallback(async () => {
    if (!testimonialsApiReady()) {
      setStatus('unconfigured');
      return;
    }
    try {
      const data = await withRetry(fetchTestimonials);
      setTestimonials(data);
      setStatus('ready');
      setStatusMessage('');
    } catch (error) {
      setStatus((current) => (current === 'ready' ? 'ready' : 'error'));
      setStatusMessage(error.message || 'Testimonials are unavailable right now.');
    }
  }, []);

  React.useEffect(() => {
    load();
    const interval = setInterval(load, 60000);
    const onFocus = () => load();
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [load]);

  // Keep structured data in step with what is actually published.
  React.useEffect(() => {
    const existing = document.getElementById('testimonial-review-schema');
    if (existing) existing.remove();
    if (!testimonials.length) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'testimonial-review-schema';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ReviewList',
      name: 'Testimonials for Semmozhiyan N S',
      itemListElement: testimonials.map((t) => ({
        '@type': 'Review',
        reviewBody: t.feedback,
        datePublished: t.date || undefined,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(t.rating || 5),
          bestRating: '5',
          worstRating: '1'
        },
        author: {
          '@type': 'Person',
          name: t.name,
          jobTitle: t.role || undefined
        },
        itemReviewed: { '@id': 'https://portfolio.vendore.tech/#person' }
      }))
    });
    document.head.appendChild(script);
  }, [testimonials]);

  const ratedTestimonials = testimonials.filter((t) => Number(t.rating) > 0);
  const averageRating = ratedTestimonials.length
    ? (ratedTestimonials.reduce((sum, t) => sum + Number(t.rating), 0) / ratedTestimonials.length).toFixed(1)
    : '—';
  const isConfigured = testimonialsApiReady();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const feedback = form.feedback.trim();

    if (!name) {
      setFormState({ status: 'error', message: 'Please enter your name.' });
      return;
    }
    if (feedback.length < 15) {
      setFormState({ status: 'error', message: 'Please write at least a sentence or two.' });
      return;
    }

    setFormState({ status: 'submitting', message: '' });

    try {
      const result = await submitTestimonial({
        name,
        role: form.role.trim(),
        company: form.company.trim(),
        rating: form.rating,
        feedback,
        website: form.website,
        elapsed: Date.now() - openedAt.current
      });

      setFormState({ status: 'success', message: result.message || 'Your feedback was received.' });
      setForm({ name: '', role: '', company: '', rating: 5, feedback: '', website: '' });
    } catch (error) {
      setFormState({ status: 'error', message: error.message || 'Your feedback could not be sent.' });
    }
  };

  const stars = (count, size = 13) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={size}
        className={
          i < count
            ? 'fill-[var(--accent-ruby)] text-[var(--accent-ruby)]'
            : 'text-[var(--text-muted)]'
        }
      />
    ));

  return (
    <section id="testimonials" className="py-28 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="05"
          subtitle="Published Feedback"
          title="Testimonials"
        />

        {/* Lead Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <TiltCard3D className="p-8 sm:p-12 border border-[var(--border-wine)] shadow-wine-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[color-mix(in_srgb,var(--accent-wine)_25%,transparent)] border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-[10px] uppercase tracking-wider">
                  <MessageSquareQuote size={11} className="text-[var(--accent-ruby)]" />
                  <span>PUBLISHED FEEDBACK</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)] leading-snug">
                  The work speaks. <span className="gradient-text italic font-normal">Published feedback</span> appears here when received.
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
                  This section shows feedback published through the testimonials endpoint. Entries appear here only after they are submitted and approved, with the reviewer's own name, role, and written feedback.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#140E1C]/70 border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1">
                      {stars(ratedTestimonials.length ? Math.round(Number(averageRating)) : 0)}
                    </div>
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {ratedTestimonials.length ? `${averageRating} average` : 'No ratings yet'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#140E1C]/70 border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
                    <BadgeCheck size={13} className="text-[var(--accent-ruby)]" />
                    <span>{ratedTestimonials.length} published testimonial{ratedTestimonials.length === 1 ? '' : 's'}</span>
                  </div>

                  <a
                    href="#leave-feedback"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white font-mono text-xs font-bold tracking-widest uppercase shadow-wine-md hover:shadow-wine-lg transition-all"
                  >
                    <span>Worked With Me? Leave Feedback</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl bg-[#140E1C]/70 border border-white/5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  What Feedback Covers
                </span>
                <ul className="space-y-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  {[
                    'Ownership & Accountability',
                    'Deployment & Release Discipline',
                    'Incident Response Under Pressure',
                    'Clear Technical Communication'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Published Testimonials */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ruby)]" />
              <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                In Their Words
              </h3>
            </div>
            <button
              onClick={load}
              className="font-mono text-xs text-[var(--accent-vibrant)] hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Refresh</span>
              <Activity size={13} />
            </button>
          </div>

          {status === 'loading' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="p-8 rounded-3xl glass-card-3d space-y-4 animate-pulse">
                  <div className="flex gap-1">
                    {stars(0)}
                  </div>
                  <div className="h-3 w-full rounded bg-white/5" />
                  <div className="h-3 w-4/5 rounded bg-white/5" />
                  <div className="h-3 w-2/3 rounded bg-white/5" />
                  <div className="pt-4 border-t border-[var(--border-subtle)] h-8 w-40 rounded bg-white/5" />
                </div>
              ))}
            </div>
          )}

          {status === 'unconfigured' && (
            <div className="p-10 rounded-3xl glass-card-3d border border-[var(--border-wine)] text-center space-y-3">
              <MessageSquareQuote size={22} className="text-[color-mix(in_srgb,var(--accent-ruby)_60%,transparent)] mx-auto" />
              <h4 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Testimonials Are Not Connected Yet
              </h4>
              <p className="text-xs text-[var(--text-secondary)] font-light max-w-lg mx-auto leading-relaxed">
                Deploy the Apps Script backend in <span className="font-mono text-[var(--text-primary)]">apps-script/Code.gs</span> and paste the Web App URL into <span className="font-mono text-[var(--text-primary)]">TESTIMONIALS_API</span>. After that, every submission appears here automatically.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="p-8 rounded-3xl glass-card-3d border border-[var(--border-wine)] text-center space-y-3">
              <Shield size={22} className="text-[var(--accent-ruby)] mx-auto" />
              <h4 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Feedback Temporarily Unavailable
              </h4>
              <p className="text-xs text-[var(--text-secondary)] font-light max-w-lg mx-auto leading-relaxed">
                {statusMessage}
              </p>
              <button
                onClick={load}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-primary)] font-mono text-xs font-semibold transition-all"
              >
                <span>Try Again</span>
              </button>
            </div>
          )}

          {status === 'ready' && testimonials.length === 0 && (
            <div className="p-10 rounded-3xl glass-card-3d border border-[var(--border-wine)] text-center space-y-3">
              <MessageSquareQuote size={22} className="text-[color-mix(in_srgb,var(--accent-ruby)_60%,transparent)] mx-auto" />
              <h4 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                No Testimonials Published Yet
              </h4>
              <p className="text-xs text-[var(--text-secondary)] font-light max-w-lg mx-auto leading-relaxed">
                No testimonials are published yet. If you have worked with me, you can leave a note below.
              </p>
              <a
                href="#leave-feedback"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1324] border border-[var(--border-wine)] text-[var(--accent-vibrant)] font-mono text-xs font-semibold transition-all"
              >
                <span>Leave the First Testimonial</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          )}

          {status === 'ready' && testimonials.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id || `${t.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                >
                  <TiltCard3D className="p-8 h-full flex flex-col justify-between group shadow-sm">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1">
                          {stars(Number(t.rating) || 5)}
                        </div>
                        <Quote size={16} className="text-[color-mix(in_srgb,var(--accent-ruby)_40%,transparent)]" />
                      </div>

                      <blockquote className="font-serif text-base text-[var(--text-primary)] leading-relaxed italic group-hover:gradient-text transition-all">
                        “{t.feedback}”
                      </blockquote>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-wine)] to-[var(--accent-ruby)] border border-white/10 flex items-center justify-center font-serif font-bold text-sm text-white shrink-0">
                          {(t.name || '?').charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                            {t.name}
                          </div>
                          <div className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                            {[t.role, t.company].filter(Boolean).join(' · ') || 'Reviewer'}
                          </div>
                        </div>
                        {formatTestimonialDate(t.date) && (
                          <span className="ml-auto font-mono text-[9px] text-[var(--text-muted)] uppercase tracking-widest shrink-0">
                            {formatTestimonialDate(t.date)}
                          </span>
                        )}
                      </div>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Submission Form */}
        <div id="leave-feedback" className="mt-16 scroll-mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="glass-card-3d rounded-3xl p-8 border border-[var(--border-wine)] shadow-wine-md">
                <div className="border-b border-[var(--border-subtle)] pb-4 mb-6">
                  <h4 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                    Leave Your Feedback
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] font-light">
                    Name and feedback are required. Everything else is optional.
                  </p>
                </div>

                {formState.status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-14 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-[color-mix(in_srgb,var(--accent-wine)_30%,transparent)] border border-[var(--border-wine)] text-[var(--accent-vibrant)] flex items-center justify-center mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <h5 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                      Feedback Received
                    </h5>
                    <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto font-light leading-relaxed">
                      {formState.message}
                    </p>
                    <button
                      onClick={() => setFormState({ status: 'idle', message: '' })}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1324] border border-[var(--border-subtle)] hover:border-[var(--border-wine)] text-[var(--text-primary)] font-mono text-xs font-semibold transition-all"
                    >
                      <span>Write Another</span>
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="testimonial-name"
                          className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                        >
                          Your Name *
                        </label>
                        <input
                          id="testimonial-name"
                          name="name"
                          type="text"
                          required
                          maxLength={80}
                          value={form.name}
                          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                          className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors placeholder-[var(--text-muted)]"
                          placeholder="First and last name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="testimonial-role"
                          className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                        >
                          Role
                        </label>
                        <input
                          id="testimonial-role"
                          name="role"
                          type="text"
                          maxLength={80}
                          value={form.role}
                          onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                          className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors placeholder-[var(--text-muted)]"
                          placeholder="e.g. Engineering Manager"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="testimonial-company"
                          className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                        >
                          Company
                        </label>
                        <input
                          id="testimonial-company"
                          name="company"
                          type="text"
                          maxLength={80}
                          value={form.company}
                          onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                          className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors placeholder-[var(--text-muted)]"
                          placeholder="e.g. NexGenAds Technologies"
                        />
                      </div>

                      <div>
                        <span className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider">
                          Rating
                        </span>
                        <div className="flex items-center gap-1.5 h-[50px]">
                          {[1, 2, 3, 4, 5].map((value) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, rating: value }))}
                              aria-label={`${value} star${value === 1 ? '' : 's'}`}
                              className="transition-transform hover:scale-110 focus:outline-none"
                            >
                              <Star
                                size={22}
                                className={
                                  value <= form.rating
                                    ? 'fill-[var(--accent-ruby)] text-[var(--accent-ruby)]'
                                    : 'text-[var(--text-muted)]'
                                }
                              />
                            </button>
                          ))}
                          <span className="font-mono text-[10px] text-[var(--text-muted)] ml-2 uppercase tracking-wider">
                            {form.rating} / 5
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="testimonial-feedback"
                        className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                      >
                        Your Feedback *
                      </label>
                      <textarea
                        id="testimonial-feedback"
                        name="feedback"
                        rows={5}
                        required
                        minLength={15}
                        maxLength={2000}
                        value={form.feedback}
                        onChange={(e) => setForm((prev) => ({ ...prev, feedback: e.target.value }))}
                        className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors resize-none placeholder-[var(--text-muted)]"
                        placeholder="What was it like working with me? What changed because of the work?"
                      />
                    </div>

                    {/* Honeypot — hidden from people, tempting to bots */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="testimonial-website">Website</label>
                      <input
                        id="testimonial-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                      />
                    </div>

                    {formState.status === 'error' && (
                      <p className="font-mono text-[11px] text-[var(--accent-vibrant)]">{formState.message}</p>
                    )}

                    <motion.button
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={formState.status === 'submitting' || !isConfigured}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white font-mono text-xs font-bold tracking-widest uppercase hover:shadow-wine-md transition-all duration-300 border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formState.status === 'submitting' ? 'Transmitting...' : 'Submit Testimonial'}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-[#140E1C]/70 border border-white/5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  How Publishing Works
                </span>
                <ul className="space-y-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  {[
                    'Submit your name, role and feedback',
                    'Every entry is reviewed for authenticity',
                    'Approved entries appear here automatically',
                    'Star ratings are shown only on published entries'
                  ].map((item, index) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ruby)]" />
                      <span>
                        <span className="text-[var(--text-muted)] mr-1">0{index + 1}.</span>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#140E1C]/70 border border-white/5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  Prefer Email?
                </span>
                <p className="text-xs text-[var(--text-secondary)] font-light leading-relaxed">
                  Send your testimonial directly and I will publish it with your permission.
                </p>
                <a
                  href="mailto:semmozhiyan40@gmail.com?subject=Testimonial%20for%20Semmozhiyan"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-vibrant)] hover:text-white transition-colors font-semibold"
                >
                  <Mail size={13} />
                  <span>semmozhiyan40@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Contact ("Direct Transmission") ---

const Contact = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({ subject: 'SRE Collaboration', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    try {
      await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
      setSubmitted(true);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          number="06"
          subtitle="Direct Communication"
          title="Initiate Transmission & Collaboration"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative & Direct Endpoints */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-3xl font-bold text-[var(--text-primary)]">
              Let's Build for <span className="gradient-text italic font-normal">Permanence</span>.
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
              Whether you are discussing site reliability engineering roles, application deployments, or cloud infrastructure challenges, my inbox is open.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { icon: Mail, label: 'Direct Email', value: 'semmozhiyan40@gmail.com', href: 'mailto:semmozhiyan40@gmail.com' },
                { icon: Linkedin, label: 'LinkedIn Network', value: 'Semmozhiyan NS', href: 'https://www.linkedin.com/in/semmozhiyan/' },
                { icon: Github, label: 'GitHub Repositories', value: '@semmozhiyan-dev', href: 'https://github.com/semmozhiyan-dev' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl glass-card-3d group transition-all"
                >
                  <div className="p-3 rounded-xl bg-[var(--accent-wine)]/25 border border-[var(--border-wine)] text-[var(--accent-vibrant)] group-hover:scale-105 transition-transform">
                    <item.icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">{item.label}</div>
                    <div className="text-xs font-bold text-[var(--text-primary)] group-hover:text-white truncate">{item.value}</div>
                  </div>
                  <ArrowUpRight size={14} className="text-[var(--text-muted)] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="glass-card-3d rounded-3xl p-8 border border-[var(--border-wine)] shadow-wine-md">
              <div className="border-b border-[var(--border-subtle)] pb-4 mb-6">
                <h4 className="font-serif text-lg font-bold text-[var(--text-primary)]">Send Direct Message</h4>
                <p className="text-xs text-[var(--text-secondary)] font-light">All communications are received with confidentiality.</p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-14 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-vibrant)] flex items-center justify-center mx-auto">
                    <Check size={28} />
                  </div>
                  <h5 className="font-serif text-xl font-bold text-[var(--text-primary)]">Transmission Received</h5>
                  <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto font-light leading-relaxed">
                    Thank you for reaching out. I will review your message and reply promptly.
                  </p>
                </motion.div>
              ) : (
                <form
                  id="contact-form"
                  name="contact_semmozhiyan"
                  data-webmcp-tool="contact_semmozhiyan"
                  data-webmcp-description="Contact Semmozhiyan NS regarding Site Reliability Engineering roles, EKSISAI, or software engineering."
                  className="space-y-6"
                  action="https://formspree.io/f/mwpbjoad"
                  method="POST"
                  onSubmit={handleSubmit}
                >
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                    >
                      Subject Matter
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      aria-label="Subject Matter"
                      data-webmcp-param="subject"
                      data-webmcp-param-description="Topic or category of inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                      className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors"
                    >
                      <option value="SRE Collaboration">Site Reliability Engineering Collaboration</option>
                      <option value="Career Opportunity">Career Opportunity / SRE Position</option>
                      <option value="Cloud Consultation">Cloud Architecture & Deployment Consultation</option>
                      <option value="General Conversation">General Conversation</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] text-[var(--text-secondary)] mb-2 uppercase tracking-wider"
                    >
                      Message Content
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      aria-label="Message Content"
                      data-webmcp-param="message"
                      data-webmcp-param-description="Context and message details of inquiry"
                      rows="5"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-[#140E1C] border border-[var(--border-subtle)] focus:border-[var(--accent-ruby)] p-4 text-xs rounded-2xl outline-none text-[var(--text-primary)] font-mono transition-colors resize-none placeholder-[var(--text-muted)]"
                      placeholder="Please convey the context of your inquiry or system specifications..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white font-mono text-xs font-bold tracking-widest uppercase hover:shadow-wine-md transition-all duration-300 border border-white/10"
                  >
                    Submit Transmission
                  </motion.button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- Architectural Luxury Footer ---

const Footer = () => (
  <footer className="border-t border-[var(--border-subtle)] bg-[#160F1E]/90 py-16 relative">
    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
      
      <div className="space-y-2 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--accent-wine)] to-[var(--accent-ruby)] flex items-center justify-center text-white shadow-wine-sm">
            <span className="font-serif font-black text-xs">S</span>
          </div>
          <span className="font-serif font-bold text-base tracking-wide text-[var(--text-primary)]">
            Semmozhiyan NS
          </span>
        </div>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          Site Reliability Engineer · Founder &amp; CEO of EKSISAI
        </p>
      </div>

      <div className="flex items-center gap-6 font-mono text-xs text-[var(--text-muted)]">
        <Link to="/journey" className="hover:text-[var(--text-primary)] transition-colors">
          The Journey
        </Link>
        <Link to="/lessons" className="hover:text-[var(--text-primary)] transition-colors">
          Life Lessons
        </Link>
        <a href="https://github.com/semmozhiyan-dev" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/semmozhiyan/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
          LinkedIn
        </a>
        <a href="mailto:semmozhiyan40@gmail.com" className="hover:text-[var(--text-primary)] transition-colors">
          Email
        </a>
      </div>

      <div className="font-mono text-[11px] text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} Semmozhiyan. All rights reserved.
      </div>

    </div>
  </footer>
);

// --- Command Palette (⌘K) ---

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = React.useState('');

  React.useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  const actions = [
    { id: 'about', label: 'About & Introduction', href: '/#about', desc: 'Semmozhiyan NS — Site Reliability Engineer and founder' },
    { id: 'ventures', label: 'Founder & Ventures', href: '/#ventures', desc: 'EKSISAI — independently operated technology brand' },
    { id: 'experience', label: 'Professional Experience', href: '/#experience', desc: 'NexGenAds Technologies · SRE Role & Projects' },
    { id: 'projects', label: 'Personal Projects', href: '/#projects', desc: 'Foodela, Vendora & Orivex product suite' },
    { id: 'journey', label: 'The Journey', href: '/journey', desc: 'Engineering, growth and independent product building' },
    { id: 'lessons', label: 'Lessons Life Taught Me', href: '/lessons', desc: 'Patience, failure, consistency, and 8 life lessons' },
    { id: 'testimonials', label: 'Testimonials', href: '/#testimonials', desc: 'Feedback published through the testimonials endpoint' },
    { id: 'contact', label: 'Direct Transmission', href: '/#contact', desc: 'Connect with Semmozhiyan NS' },
  ];

  const filtered = actions.filter(a =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleNavigate = (href) => {
    if (href.startsWith('/#')) {
      window.location.href = href;
    } else {
      window.location.href = href;
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[70]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed left-1/2 top-[22%] -translate-x-1/2 w-full max-w-lg bg-[#1C1324] border border-[var(--border-wine)] shadow-2xl rounded-3xl overflow-hidden z-[80]"
          >
            <div className="flex items-center px-6 py-4 border-b border-[var(--border-subtle)] bg-[#140E1C]">
              <Search size={15} className="text-[var(--accent-ruby)] mr-3 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Search portfolio sections, projects, or journey..."
                className="flex-1 bg-transparent outline-none text-[var(--text-primary)] placeholder-[var(--text-muted)] font-mono text-xs"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <span className="px-2 py-0.5 text-[9px] font-mono rounded border border-[var(--border-subtle)] bg-[#1C1324] text-[var(--text-muted)]">
                ESC
              </span>
            </div>

            <div className="max-h-[300px] overflow-y-auto p-3">
              {filtered.map(action => (
                <button
                  key={action.id}
                  onClick={() => handleNavigate(action.href)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-[#140E1C] text-[var(--text-secondary)] hover:text-white transition-all text-left group"
                >
                  <div>
                    <div className="font-serif text-sm font-bold group-hover:text-white">{action.label}</div>
                    <div className="text-[10px] text-[var(--text-muted)] font-mono">{action.desc}</div>
                  </div>
                  <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 text-[var(--accent-ruby)] transition-opacity" />
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center text-[var(--text-muted)] font-mono text-xs">
                  No matching section found for "{query}"
                </div>
              )}
            </div>

            <div className="px-6 py-3 bg-[#140E1C] border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
              <span>Navigation</span>
              <span>Press ESC to dismiss</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Resume Modal ---

const ResumeModal = ({ isOpen, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[80]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="fixed inset-4 md:inset-10 bg-[#1C1324] border border-[var(--border-wine)] shadow-2xl rounded-3xl overflow-hidden z-[90] flex flex-col"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[#140E1C]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-ruby)] flex items-center justify-center">
                <FileText size={15} />
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-[var(--text-primary)]">
                  SEMMOZHIYAN_RESUME.pdf
                </h3>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">Site Reliability Engineer · NexGenAds Technologies</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/SEMMOZHIYAN_RESUME%20(4).pdf"
                download
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-wine)]/30 border border-[var(--border-wine)] text-[var(--accent-vibrant)] hover:text-white font-mono text-xs font-semibold transition-colors"
                title="Download PDF"
              >
                <Download size={13} />
                <span>Download</span>
              </a>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-xl text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-[#140E1C] relative">
            <iframe
              src="/SEMMOZHIYAN_RESUME%20(4).pdf"
              className="w-full h-full"
              title="Semmozhiyan Resume"
            />
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// --- Floating Action Controls ---

const FloatingActions = ({ onOpenCmd, onOpenResume }) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 250);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenResume}
            className="flex items-center gap-2 px-5 py-3 bg-[#1C1324]/90 backdrop-blur-xl border border-[var(--border-wine)] text-[var(--text-primary)] rounded-full shadow-wine-md hover:shadow-wine-lg transition-all font-mono text-xs font-bold"
          >
            <Download size={14} className="text-[var(--accent-ruby)]" />
            <span>RESUME</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCmd}
            className="p-3.5 bg-gradient-to-r from-[var(--accent-wine)] to-[var(--accent-ruby)] text-white rounded-full shadow-wine-md hover:shadow-wine-lg transition-all border border-white/10"
            title="Command Palette (⌘K)"
          >
            <Command size={18} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Home Page Component ---

const HomePage = ({ onOpenResume }) => {
  const activeSection = useActiveSection(['about', 'ventures', 'experience', 'projects', 'journey', 'lessons', 'testimonials', 'contact']);

  return (
    <>
      <Navigation
        activeSection={activeSection}
        onOpenResume={onOpenResume}
      />

      <main>
        <Hero onOpenResume={onOpenResume} />
        <FounderVentures />
        <ProfessionalExperience />
        <PersonalProjects />
        <JourneyPreview />
        <LessonsPreview />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

// --- App Root with Routes ---

const App = () => {
  const [isCmdOpen, setIsCmdOpen] = React.useState(false);
  const [isResumeOpen, setIsResumeOpen] = React.useState(false);
  usePageMetadata();

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#140E1C] text-[var(--text-primary)] selection:bg-[var(--accent-wine)] selection:text-white relative overflow-x-hidden">
      <AtmosphericBackground />

      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage onOpenResume={() => setIsResumeOpen(true)} />} />
          <Route path="/journey" element={<JourneyPage onOpenResume={() => setIsResumeOpen(true)} />} />
          <Route path="/lessons" element={<LessonsPage onOpenResume={() => setIsResumeOpen(true)} />} />
        </Routes>

        <FloatingActions
          onOpenCmd={() => setIsCmdOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        <CommandPalette
          isOpen={isCmdOpen}
          onClose={() => setIsCmdOpen(false)}
        />
      </div>
    </div>
  );
};

export default App;
