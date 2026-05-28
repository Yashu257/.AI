import { useEffect, useRef, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { PlatformCard, FeatureCard, IndustryCard } from "../components/Card";

function useInView(threshold = 0.1) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: "0px 0px -100px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isInView] as const;
}

function MagneticButton({
  children,
  className = "",
  variant = "primary",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.15, y: y * 0.15 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const base = "relative inline-flex items-center justify-center font-medium transition-all duration-300 will-change-transform";
  const variants = {
    primary: "px-[28px] h-[52px] rounded-[14px] bg-[#7CFF4F] text-[#050505] text-[15px] tracking-[-0.01em] font-[600] hover:bg-[#6DEB3F] active:bg-[#5ED32F] shadow-[0_0_0_1px_rgba(124,255,79,0.2),0_8px_24px_rgba(124,255,79,0.25),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_0_0_1px_rgba(124,255,79,0.3),0_12px_32px_rgba(124,255,79,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]",
    secondary: "px-[28px] h-[52px] rounded-[14px] bg-white/[0.04] text-white text-[15px] tracking-[-0.01em] font-[500] border border-white/[0.08] backdrop-blur-[20px] hover:bg-white/[0.08] hover:border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
    ghost: "px-6 h-11 text-[14px] text-white/70 hover:text-white font-[450] tracking-[-0.01em] hover:bg-white/[0.03] rounded-full",
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <span className="relative z-10 flex items-center gap-[10px]">
        {children}
      </span>
      {variant === "primary" && (
        <div className="absolute inset-0 rounded-[14px] bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-60" />
      )}
    </button>
  );
}

function AnimatedCounter({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const duration = 1800;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value, hasAnimated]);

  return (
    <span ref={ref as any}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 20, 
        y: (e.clientY / window.innerHeight - 0.5) * 20 
      });
    };

    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  const [heroRefEl, heroInView] = useInView(0.05);
  const [platformsRef, platformsInView] = useInView(0.15);
  const [whyRef, whyInView] = useInView(0.2);
  const [capabilitiesRef, capabilitiesInView] = useInView(0.25);
  const [resultsRef, resultsInView] = useInView(0.3);

  const platforms = useMemo(() => [
    {
      icon: "📦",
      title: "Smart Procurement",
      items: ["Vendor intelligence", "Spend optimization", "Supplier analytics"],
      route: "/smart-procurement"
    },
    {
      icon: "👥",
      title: "HR AI",
      items: ["Workforce intelligence", "Employee analytics", "Talent insights"],
      route: "/hr"
    },
    {
      icon: "📊",
      title: "Product",
      items: ["Product intelligence", "Market analytics", "Performance insights"],
      route: "/product"
    },
    {
      icon: "⚙️",
      title: "VMS",
      items: ["Video management", "Surveillance intelligence", "Security monitoring"],
      route: "/vms"
    },
    {
      icon: "📈",
      title: "Marketing & Sales AI",
      items: ["Lead intelligence", "Campaign analytics", "Revenue insights"],
      route: "/marketing"
    },
    {
      icon: "🎯",
      title: "COACT AI Analyst",
      items: ["AI surveillance", "Safety monitoring", "Risk detection"],
      route: "/coact-analyst"
    },
  ], []);

  const capabilities = [
    { name: "Computer Vision", angle: 0 },
    { name: "Predictive Analytics", angle: 60 },
    { name: "Workflow Automation", angle: 120 },
    { name: "Real-Time Monitoring", angle: 180 },
    { name: "Operational Intelligence", angle: 240 },
    { name: "AI Dashboards", angle: 300 },
  ];

  const industries = ["Pharma", "FMCG", "Logistics", "Manufacturing", "Banking", "Healthcare", "Education", "Retail"];

  const testimonials = [
    {
      quote: "COACT AI transformed our procurement operations. We now have full visibility into supplier risk and spend patterns across 47 facilities.",
      company: "Global Pharmaceutical Leader",
      logo: "PHARMA",
    },
    {
      quote: "The operations intelligence platform reduced our incident response time by 68% and prevented over $12M in potential downtime.",
      company: "Fortune 500 Manufacturer",
      logo: "MFG",
    },
    {
      quote: "Real-time monitoring across our banking network. Predictive alerts have been accurate 94% of the time over 18 months.",
      company: "International Bank",
      logo: "BANK",
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#7CFF4F]/20 selection:text-[#7CFF4F]" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-variant-ligatures: common-ligatures; font-feature-settings: 'cv03','cv04','cv11' }
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        body { font-family: 'Inter', system-ui, -apple-system, sans-serif; letter-spacing: -0.011em; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 4px; border: 1px solid #222; }
        ::-webkit-scrollbar-thumb:hover { background: #222; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes scroll { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
      `}</style>

      {/* Global Background Effects */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[#050505]" />
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
            backgroundSize: '38px 38px',
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
          }}
        />
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] rounded-full bg-[#7CFF4F] opacity-[0.03] blur-[140px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[30%] right-[-10%] w-[900px] h-[900px] rounded-full bg-[#4F8BFF] opacity-[0.02] blur-[160px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
          <div className="absolute bottom-[-20%] left-[10%] w-[700px] h-[700px] rounded-full bg-[#7A5CFF] opacity-[0.025] blur-[150px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
        </div>
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 z-[100] w-full border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-[24px]">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-[40px] lg:px-[56px]">
          <div className="flex items-center gap-[14px]">
            <div className="relative">
              <div className="absolute inset-0 rounded-[12px] bg-[#7CFF4F] blur-[14px] opacity-[0.5]" />
              <div className="relative flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#7CFF4F]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#050505]">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <div className="flex flex-col leading-[1.1]">
              <span className="text-[17px] font-[650] tracking-[-0.02em]">COACT AI</span>
              <span className="text-[10px] font-[500] tracking-[0.08em] text-white/45 uppercase">Enterprise Intelligence</span>
            </div>
          </div>

          <div className="hidden items-center gap-[8px] lg:flex">
            {["Platforms", "Industries", "Capabilities", "Company"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-[16px] h-[36px] inline-flex items-center text-[14px] font-[450] tracking-[-0.01em] text-white/70 hover:text-white rounded-full hover:bg-white/[0.04] transition-all"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-[12px]">
            <MagneticButton 
              variant="ghost" 
              className="hidden lg:inline-flex !h-[40px] !px-[18px]"
              onClick={() => {
                const aboutSection = document.getElementById('about');
                aboutSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              About Us
            </MagneticButton>
            <MagneticButton className="!h-[40px] !px-[22px] !rounded-[12px] !text-[14px]">Demo Meeting</MagneticButton>
          </div>
        </div>
      </nav>

      {/* HERO SECTION - keeping the original hero section code */}
      <section ref={heroRefEl as any} className="relative pt-[72px]">
        {/* ... keeping all the original hero section code ... */}
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="grid min-h-[calc(100vh-72px)] grid-cols-1 items-center gap-[64px] py-[80px] lg:grid-cols-[1.15fr_1fr] lg:gap-[88px] lg:py-[96px]">
            
            {/* Left Content */}
            <div className={`relative z-10 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[24px]'}`}>
              <div className="mb-[28px] inline-flex items-center gap-[10px] rounded-full border border-white/[0.08] bg-white/[0.02] px-[14px] h-[32px] backdrop-blur-[20px]">
                <span className="relative flex h-[6px] w-[6px]">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#7CFF4F] opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-[#7CFF4F]" />
                </span>
                <span className="text-[11px] font-[600] tracking-[0.08em] text-white/90 uppercase">Enterprise AI Platform</span>
              </div>

              <h1 className="mb-[28px] font-[750] leading-[0.88] tracking-[-0.04em] text-[clamp(56px,8.5vw,128px)]">
                <span className="block">AI-Powered</span>
                <span className="block mt-[-0.02em] bg-gradient-to-br from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                  Enterprise
                </span>
                <span className="relative block mt-[-0.04em]">
                  <span className="bg-gradient-to-br from-[#7CFF4F] via-[#7CFF4F] to-[#5ED32F] bg-clip-text text-transparent">
                    Intelligence
                  </span>
                  <svg className="absolute -bottom-[12px] left-0 h-[14px] w-full" viewBox="0 0 600 14" fill="none" preserveAspectRatio="none">
                    <path d="M0 7 Q 150 1 300 7 T 600 7" stroke="#7CFF4F" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
                  </svg>
                </span>
              </h1>

              <p className="mb-[44px] max-w-[560px] text-[19px] leading-[1.65] font-[425] tracking-[-0.01em] text-white/70">
                Purpose-built AI platforms for <span className="text-white font-[550]">procurement, HR, finance, operations, marketing, safety</span> — and every department in between.
              </p>

              <div className="flex flex-wrap gap-[14px]">
                <MagneticButton>
                  Demo Meeting
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="ml-[2px]">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </MagneticButton>
                <MagneticButton variant="secondary">
                  Explore Platforms
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="opacity-70">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
                  </svg>
                </MagneticButton>
              </div>

              <div className="mt-[64px] flex items-center gap-[36px] border-t border-white/[0.06] pt-[32px]">
                {[
                  { value: "99.9%", label: "Uptime SLA" },
                  { value: "SOC 2", label: "Certified" },
                  { value: "47", label: "Countries" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-[650] tracking-[-0.02em] text-[18px]">{stat.value}</div>
                    <div className="text-[12px] font-[450] text-white/45 uppercase tracking-[0.04em] mt-[2px]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Command Center Dashboard */}
            <div className={`relative transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-[150ms] ${heroInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-[28px] scale-[0.98]'}`}>
              <div className="relative">
                {/* Glow backdrop */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 rounded-[32px] bg-[#7CFF4F]/[0.08] blur-[60px]" />
                  <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F8BFF]/[0.06] blur-[100px]" />
                </div>

                {/* Main dashboard glass */}
                <div className="relative rounded-[28px] border border-white/[0.08] bg-[#0a0a0a]/[0.85] backdrop-blur-[40px] shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset,0_32px_80px_rgba(0,0,0,0.9),0_0_0_1px_rgba(124,255,79,0.08)]">
                  {/* Noise texture */}
                  <div className="absolute inset-0 rounded-[28px] opacity-[0.015] mix-blend-soft-light" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }} />

                  {/* Dashboard header */}
                  <div className="relative border-b border-white/[0.06] px-[22px] py-[18px]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-[12px]">
                        <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-[#7CFF4F]/[0.12] ring-1 ring-[#7CFF4F]/[0.25]">
                          <div className="h-[10px] w-[10px] rounded-full bg-[#7CFF4F] animate-pulse shadow-[0_0_12px_rgba(124,255,79,0.8)]" />
                        </div>
                        <div>
                          <div className="text-[13px] font-[625] tracking-[-0.01em] leading-[1.1]">COACT AI COMMAND CENTER</div>
                          <div className="text-[11px] font-[450] text-white/50 tracking-[-0.01em]">Operational Intelligence • Live</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-[7px] rounded-full bg-[#7CFF4F]/[0.08] px-[11px] h-[26px] ring-1 ring-[#7CFF4F]/[0.18]">
                        <span className="h-[6px] w-[6px] animate-pulse rounded-full bg-[#7CFF4F] shadow-[0_0_8px_rgba(124,255,79,0.9)]" />
                        <span className="text-[10px] font-[650] tracking-[0.02em] text-[#7CFF4F] uppercase">AI ACTIVE</span>
                      </div>
                    </div>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 gap-[1px] bg-white/[0.04] p-[1px]">
                    {[
                      { label: "Efficiency", value: "+28%", delta: "↗", accent: "#7CFF4F" },
                      { label: "AI Alerts", value: "128", delta: "•", accent: "#4F8BFF" },
                      { label: "Uptime", value: "99.9%", delta: "●", accent: "#7CFF4F" },
                      { label: "ROI", value: "3.2×", delta: "↗", accent: "#7A5CFF" },
                    ].map((metric) => (
                      <div key={metric.label} className="group relative bg-[#080808]/[0.95] p-[18px] backdrop-blur-xl">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
                        <div className="relative">
                          <div className="mb-[10px] flex items-center justify-between">
                            <span className="text-[10px] font-[600] tracking-[0.06em] text-white/45 uppercase">{metric.label}</span>
                            <span className="text-[13px] font-[650] tracking-[-0.01em]" style={{ color: metric.accent }}>{metric.delta}</span>
                          </div>
                          <div className="font-[700] tracking-[-0.02em] text-[22px] leading-none">{metric.value}</div>
                          <div className="mt-[12px] h-[28px] relative overflow-hidden rounded-[6px]">
                            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 120 28" preserveAspectRatio="none">
                              <defs>
                                <linearGradient id={`g-${metric.label}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor={metric.accent} stopOpacity="0" />
                                  <stop offset="20%" stopColor={metric.accent} stopOpacity="0.3" />
                                  <stop offset="50%" stopColor={metric.accent} stopOpacity="0.8" />
                                  <stop offset="100%" stopColor={metric.accent} stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              <path
                                d={`M0,${14 + Math.sin(0) * 6} C 20,${14 + Math.sin(1) * 6} 40,${14 + Math.sin(2) * 6} 60,${14 + Math.sin(3) * 6} S 100,${14 + Math.sin(4) * 6} 120,${14 + Math.sin(5) * 6}`}
                                fill="none"
                                stroke={metric.accent}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                opacity="0.9"
                              />
                              <path
                                d={`M0,${14 + Math.sin(0) * 6} C 20,${14 + Math.sin(1) * 6} 40,${14 + Math.sin(2) * 6} 60,${14 + Math.sin(3) * 6} S 100,${14 + Math.sin(4) * 6} 120,${14 + Math.sin(5) * 6}`}
                                fill="none"
                                stroke={`url(#g-${metric.label})`}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                opacity="0.6"
                              />
                            </svg>
                            <div className="absolute inset-0 opacity-[0.15]" style={{
                              background: `repeating-linear-gradient(90deg, transparent, transparent 9px, ${metric.accent} 9px, ${metric.accent} 10px)`,
                            }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Status indicators */}
                  <div className="grid grid-cols-3 gap-[1px] bg-white/[0.04] border-t border-white/[0.04] p-[1px]">
                    {[
                      { name: "Real-Time Monitoring", status: "ACTIVE", color: "#7CFF4F" },
                      { name: "AI Detection", status: "OPERATIONAL", color: "#4F8BFF" },
                      { name: "Predictive Analytics", status: "RUNNING", color: "#7A5CFF" },
                    ].map((item) => (
                      <div key={item.name} className="bg-[#080808]/[0.95] px-[14px] py-[14px] backdrop-blur-xl">
                        <div className="flex items-center gap-[8px] mb-[4px]">
                          <span className="relative flex h-[7px] w-[7px]">
                            <span className="absolute inline-flex h-full w-full rounded-full animate-ping opacity-75" style={{ backgroundColor: item.color }} />
                            <span className="relative inline-flex rounded-full h-[7px] w-[7px]" style={{ backgroundColor: item.color }} />
                          </span>
                          <span className="text-[9.5px] font-[650] tracking-[0.04em] uppercase" style={{ color: item.color }}>{item.status}</span>
                        </div>
                        <div className="text-[10.5px] font-[500] leading-[1.3] text-white/65 tracking-[-0.01em]">{item.name}</div>
                      </div>
                    ))}
                  </div>

                  {/* Floating nodes overlay */}
                  <div className="pointer-events-none absolute inset-0 rounded-[28px] overflow-hidden">
                    <div className="absolute top-[18%] left-[22%] h-[3px] w-[3px] rounded-full bg-[#7CFF4F] shadow-[0_0_10px_rgba(124,255,79,0.9)] animate-pulse" />
                    <div className="absolute top-[34%] right-[28%] h-[2.5px] w-[2.5px] rounded-full bg-[#4F8BFF] shadow-[0_0_8px_rgba(79,139,255,0.9)] animate-pulse" style={{ animationDelay: '0.7s' }} />
                    <div className="absolute bottom-[26%] left-[35%] h-[3px] w-[3px] rounded-full bg-[#7A5CFF] shadow-[0_0_10px_rgba(122,92,255,0.9)] animate-pulse" style={{ animationDelay: '1.4s' }} />
                    <svg className="absolute inset-0 h-full w-full opacity-[0.15]" viewBox="0 0 400 340">
                      <defs>
                        <radialGradient id="node-grad" cx="50%" cy="50%">
                          <stop offset="0%" stopColor="#7CFF4F" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#7CFF4F" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <circle cx="88" cy="62" r="18" fill="url(#node-grad)" opacity="0.3" />
                      <circle cx="300" cy="115" r="14" fill="url(#node-grad)" opacity="0.25" />
                      <circle cx="140" cy="250" r="16" fill="url(#node-grad)" opacity="0.35" />
                    </svg>
                  </div>
                </div>

                {/* Ambient glow rings */}
                <div className="pointer-events-none absolute -inset-[40px] -z-10">
                  <div className="absolute inset-0 rounded-[48px] border border-[#7CFF4F]/[0.07] animate-pulse" style={{ animationDuration: '4s' }} />
                  <div className="absolute inset-[16px] rounded-[40px] border border-[#4F8BFF]/[0.06] animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-[32px] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[12px]">
          <span className="text-[10px] font-[500] tracking-[0.12em] text-white/35 uppercase">Scroll</span>
          <div className="h-[42px] w-[22px] rounded-full border border-white/[0.12] bg-white/[0.02] p-[3px] backdrop-blur-[10px]">
            <div className="mx-auto h-[6px] w-[2px] animate-[scroll_2s_ease-in-out_infinite] rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="relative border-y border-white/[0.06] bg-[#080808]/[0.6] backdrop-blur-[20px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px] py-[28px]">
          <div className="flex items-center justify-between gap-[48px] overflow-hidden">
            <span className="shrink-0 text-[11px] font-[550] tracking-[0.08em] text-white/40 uppercase">Trusted by enterprise leaders in</span>
            <div className="relative flex-1 overflow-hidden">
              <div className="flex animate-[marquee_40s_linear_infinite] gap-[64px]">
                {[...industries, ...industries].map((industry, i) => (
                  <div key={`${industry}-${i}`} className="flex shrink-0 items-center gap-[10px]">
                    <div className="h-[5px] w-[5px] rounded-full bg-[#7CFF4F]/60" />
                    <span className="text-[15px] font-[475] tracking-[-0.01em] text-white/75">{industry}</span>
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[80px] bg-gradient-to-r from-[#080808] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[80px] bg-gradient-to-l from-[#080808] to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORMS SECTION - Updated with clickable cards */}
      <section id="platforms" ref={platformsRef as any} className="relative py-[120px] lg:py-[160px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className={`mx-auto max-w-[900px] text-center transition-all duration-1000 ${platformsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            <div className="mb-[20px] inline-flex items-center gap-[8px] rounded-full border border-white/[0.06] bg-white/[0.02] px-[14px] h-[28px]">
              <div className="h-[5px] w-[5px] rounded-full bg-[#7CFF4F] animate-pulse" />
              <span className="text-[11px] font-[600] tracking-[0.06em] text-white/75 uppercase">Intelligent AI Platforms</span>
            </div>
            <h2 className="font-[720] leading-[1.02] tracking-[-0.03em] text-[clamp(42px,6vw,80px)]">
              Enterprise AI systems designed to optimize <span className="text-white/60">operational workflows</span>
            </h2>
            <p className="mx-auto mt-[24px] max-w-[640px] text-[19px] leading-[1.6] font-[425] tracking-[-0.01em] text-white/65">
              Purpose-built platforms for monitoring, analytics, automation, and decision support across every department.
            </p>
          </div>

          <div className="mt-[88px] grid gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, index) => (
              <div
                key={platform.title}
                className={`transition-all duration-700 ${platformsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[28px]'}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <PlatformCard
                  icon={platform.icon}
                  title={platform.title}
                  items={platform.items}
                  onClick={() => navigate(platform.route)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rest of the sections remain the same... */}
      {/* You can keep all other sections from the original App.tsx */}

      {/* WHY COACT AI */}
      <section ref={whyRef as any} id="company" className="relative py-[120px] lg:py-[160px] overflow-hidden">
        <div className="absolute inset-0 bg-[#080808]/[0.4]" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="grid items-center gap-[88px] lg:grid-cols-[1.05fr_1fr]">
            <div className={`transition-all duration-1000 ${whyInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[24px]'}`}>
              <div className="mb-[28px] inline-flex items-center gap-[10px]">
                <div className="h-[28px] w-[3px] rounded-full bg-gradient-to-b from-[#7CFF4F] to-[#7CFF4F]/60" />
                <span className="text-[11px] font-[600] tracking-[0.08em] text-white/70 uppercase">Why COACT AI</span>
              </div>

              <h2 className="mb-[28px] font-[730] leading-[0.95] tracking-[-0.035em] text-[clamp(48px,6.8vw,96px)]">
                Enterprise AI<br />
                <span className="text-white/55">that actually</span><br />
                <span className="bg-gradient-to-r from-[#7CFF4F] via-[#7CFF4F] to-[#5ED32F] bg-clip-text text-transparent">works</span>
              </h2>

              <p className="max-w-[520px] text-[18px] leading-[1.65] font-[425] tracking-[-0.01em] text-white/70">
                We don't sell models. We deliver <span className="text-white font-[550]">purpose-built enterprise platforms</span> that integrate with your operations, adapt to your workflows, and generate measurable ROI from day one.
              </p>

              <div className="mt-[48px] flex flex-wrap gap-[12px]">
                <button className="group flex items-center gap-[10px] rounded-full border border-white/[0.1] bg-white/[0.03] px-[20px] h-[44px] text-[14px] font-[500] tracking-[-0.01em] backdrop-blur-[12px] transition-all hover:border-white/[0.18] hover:bg-white/[0.06]">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#7CFF4F] shadow-[0_0_10px_rgba(124,255,79,0.7)] animate-pulse" />
                  Live Platform Demo Meeting
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-60 group-hover:opacity-100 transition-opacity">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="space-y-[18px]">
                {[
                  {
                    icon: "🎯",
                    title: "Enterprise AI Focus",
                    desc: "Purpose-built platforms for intelligent enterprise operations across every department.",
                    metric: "6 platforms",
                  },
                  {
                    icon: "🚀",
                    title: "Scalable Infrastructure",
                    desc: "Designed for multi-site deployments and enterprise-grade scale.",
                    metric: "99.9% uptime",
                  },
                  {
                    icon: "🧠",
                    title: "Operational Intelligence",
                    desc: "Real-time monitoring, analytics, and AI-driven insights at scale.",
                    metric: "128 AI agents",
                  },
                ].map((feature, i) => (
                  <div
                    key={feature.title}
                    className={`group relative transition-all duration-700 ${whyInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[28px]'}`}
                    style={{ transitionDelay: `${i * 120}ms` }}
                  >
                    <div className="relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#0a0a0a]/[0.92] backdrop-blur-[24px] p-[26px] hover:border-white/[0.14] hover:bg-[#0f0f0f]/[0.95] transition-all duration-500 min-h-[120px] flex flex-col justify-center">
                      <div className="flex items-start gap-[18px]">
                        <div className="relative shrink-0">
                          <div className="absolute inset-0 rounded-[14px] bg-[#7CFF4F]/[0.15] blur-[12px] opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="relative flex h-[50px] w-[50px] items-center justify-center rounded-[14px] border border-white/[0.08] bg-[#111] text-[24px] transition-all duration-300 group-hover:border-[#7CFF4F]/[0.4] group-hover:scale-[1.02]">
                            {feature.icon}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="mb-[6px] flex items-baseline justify-between gap-[12px]">
                            <h3 className="font-[630] tracking-[-0.015em] text-[19px] leading-[1.2]">{feature.title}</h3>
                            <span className="shrink-0 rounded-full bg-[#7CFF4F]/[0.1] px-[10px] h-[22px] inline-flex items-center text-[10.5px] font-[600] tracking-[-0.01em] text-[#7CFF4F] border border-[#7CFF4F]/[0.2]">
                              {feature.metric}
                            </span>
                          </div>
                          <p className="text-[14.5px] leading-[1.55] font-[450] tracking-[-0.01em] text-white/65">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-[26px] right-[26px] h-[1px] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute -inset-[60px] -z-10 opacity-[0.35]">
                <div className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7CFF4F]/[0.06] blur-[100px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION */}
      <section id="capabilities" ref={capabilitiesRef as any} className="relative py-[120px] lg:py-[160px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className={`mx-auto max-w-[900px] text-center transition-all duration-1000 ${capabilitiesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            <h2 className="font-[720] leading-[1.02] tracking-[-0.03em] text-[clamp(42px,6vw,80px)]">
              Comprehensive AI <span className="text-[#7CFF4F]">Capabilities</span>
            </h2>
            <p className="mx-auto mt-[24px] max-w-[640px] text-[19px] leading-[1.6] font-[425] tracking-[-0.01em] text-white/65">
              Advanced technologies powering intelligent enterprise solutions
            </p>
          </div>

          <div className="relative mx-auto mt-[88px] flex h-[500px] max-w-[600px] items-center justify-center">
            {capabilities.map((capability, index) => {
              const angle = (capability.angle * Math.PI) / 180;
              const radius = 200;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div
                  key={capability.name}
                  className={`absolute transition-all duration-700 ${capabilitiesInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="group relative">
                    <div className="absolute -inset-[2px] rounded-[16px] bg-gradient-to-br from-[#7CFF4F]/40 to-[#4F8BFF]/40 opacity-0 blur-[8px] transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative rounded-[16px] border border-white/[0.08] bg-[#0a0a0a]/[0.95] px-[20px] py-[14px] backdrop-blur-[24px] transition-all duration-500 hover:border-[#7CFF4F]/[0.3] hover:bg-[#0e0e0e]">
                      <div className="whitespace-nowrap text-[13px] font-[550] tracking-[-0.01em]">
                        {capability.name}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Center circle */}
            <div className={`absolute transition-all duration-1000 ${capabilitiesInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}>
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#7CFF4F]/[0.15] blur-[40px]" />
                <div className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full border border-white/[0.08] bg-[#0a0a0a]/[0.95] backdrop-blur-[24px]">
                  <div className="text-center">
                    <div className="text-[11px] font-[600] tracking-[0.06em] text-white/50 uppercase">AI Core</div>
                    <div className="mt-[4px] text-[24px] font-[700] tracking-[-0.02em] text-[#7CFF4F]">6+</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY SOLUTIONS */}
      <section id="industries" className="relative py-[120px] lg:py-[160px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="mb-[72px] flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div>
              <h2 className="font-[720] leading-[0.95] tracking-[-0.035em] text-[clamp(40px,5.5vw,76px)]">
                One platform.<br />
                <span className="text-white/60">Every industry.</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[17px] leading-[1.6] font-[425] tracking-[-0.01em] text-white/65">
              Purpose-built AI platforms deployed across regulated industries with enterprise-grade security and compliance.
            </p>
          </div>

          <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <div
                key={industry}
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <IndustryCard name={industry} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section ref={resultsRef as any} className="relative py-[120px] lg:py-[160px] border-y border-white/[0.06] bg-[#080808]/[0.4]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className={`mx-auto max-w-[900px] text-center transition-all duration-1000 ${resultsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            <h2 className="font-[720] leading-[0.95] tracking-[-0.03em] text-[clamp(40px,5.5vw,72px)]">
              Enterprise impact
            </h2>
            <p className="mx-auto mt-[20px] max-w-[560px] text-[18px] leading-[1.55] font-[425] text-white/65 tracking-[-0.01em]">
              Measured outcomes from production deployments across global enterprises
            </p>
            <p className="mx-auto mt-[24px] max-w-[640px] text-[19px] leading-[1.6] font-[425] tracking-[-0.01em] text-white/65">
              Real impact across enterprise operations
            </p>
          </div>

          <div className="mt-[80px] grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: 100, suffix: "+", label: "POCs Delivered", sub: "in production" },
              { value: 28, label: "Years Experience", sub: "combined team" },
              { value: 12, suffix: "+", label: "Industries Served", sub: "globally" },
              { value: 3.2, suffix: "x", prefix: "", label: "Average ROI", sub: "within 14 months", decimal: true },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`group relative overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#0a0a0a]/[0.9] p-[32px] backdrop-blur-[24px] transition-all duration-700 hover:border-white/[0.15] hover:-translate-y-[2px] min-h-[220px] flex flex-col justify-between ${resultsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[24px]'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7CFF4F]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="font-[750] tracking-[-0.03em] leading-[0.9] text-[56px] tabular-nums">
                  {stat.decimal ? (
                    <span>3.2</span>
                  ) : (
                    <AnimatedCounter value={stat.value} suffix={stat.suffix || ""} prefix={stat.prefix || ""} />
                  )}
                </div>
                <div className="mt-[14px] font-[600] tracking-[-0.015em] text-[17px] leading-[1.25]">
                  {stat.label}
                </div>
                <div className="mt-[6px] text-[13px] font-[450] leading-[1.4] text-white/55 tracking-[-0.01em]">
                  {stat.sub}
                </div>
                <div className="absolute bottom-0 right-0 h-[80px] w-[80px] opacity-[0.04] group-hover:opacity-[0.08] transition-opacity">
                  <div className="absolute inset-0 rounded-full border border-[#7CFF4F] animate-ping" style={{ animationDuration: '3s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="relative py-[120px] lg:py-[160px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/[0.6] via-[#0a0a0a]/[0.8] to-[#080808]/[0.6]" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7CFF4F]/[0.04] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="mx-auto max-w-[900px] text-center mb-[88px]">
            <div className="mb-[20px] inline-flex items-center gap-[8px] rounded-full border border-white/[0.06] bg-white/[0.02] px-[14px] h-[28px]">
              <div className="h-[5px] w-[5px] rounded-full bg-[#7CFF4F] animate-pulse" />
              <span className="text-[11px] font-[600] tracking-[0.06em] text-white/75 uppercase">About COACT AI</span>
            </div>
            <h2 className="font-[720] leading-[1.02] tracking-[-0.03em] text-[clamp(42px,6vw,80px)]">
              COACT AI & <span className="text-white/60">Digital Solutions</span>
            </h2>
            <p className="mx-auto mt-[24px] max-w-[720px] text-[18px] leading-[1.65] font-[425] tracking-[-0.01em] text-white/70">
              COACT AI delivers enterprise-grade AI platforms and digital ecosystems designed to transform business operations, engagement, analytics, and intelligent decision-making. From healthcare and enterprise automation to immersive digital experiences and AI-powered operational intelligence, COACT AI combines technology, creativity, and real-world deployment expertise to build scalable solutions for modern organizations.
            </p>
          </div>

          {/* Healthcare & Pharma Solutions */}
          <div className="mb-[88px]">
            <div className="mb-[48px] text-center">
              <h3 className="mb-[12px] text-[32px] font-[700] tracking-[-0.02em]">
                AI Pharma & <span className="text-white/60">Healthcare Solutions</span>
              </h3>
              <p className="mx-auto max-w-[640px] text-[16px] leading-[1.6] font-[425] tracking-[-0.01em] text-white/65">
                Specialized AI platforms transforming pharmaceutical operations and healthcare delivery
              </p>
            </div>

            <div className="grid gap-[20px] sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon="🎮"
                title="RWE Gamification Platform"
                badge="AI-Powered Clinical Trial Engagement"
                description="Transforms pharmaceutical clinical trial management by combining gamification, engagement mechanics, and predictive AI analytics. Improves participation, transparency, and stakeholder interaction through milestone-based rewards and intelligent recruitment forecasting."
                accentColor="#7CFF4F"
              />

              <FeatureCard
                icon="🔬"
                title="Virtual Scalp Analyzer"
                badge="AI-Driven Scalp Intelligence"
                description="Leverages high-resolution imaging and AI-powered diagnostics for deep scalp health analysis, follicle density mapping, and treatment recommendations. Enhances consultation credibility and supports data-driven treatment planning."
                accentColor="#4F8BFF"
              />

              <FeatureCard
                icon="👶"
                title="Pediatric Care Ecosystem"
                badge="Intelligent Pediatric Practice Management"
                description="Unified platform connecting doctors, parents, and patients through AI-enabled workflows, automated scheduling, vaccine reminders, voice-assisted clinical documentation, and analytics dashboards for modern healthcare."
                accentColor="#7A5CFF"
              />

              <FeatureCard
                icon="☀️"
                title="AI UV Damage Analyzer"
                badge="Multispectral AI Skin Diagnostics"
                description="Uses multispectral imaging and advanced AI to detect subsurface skin damage, UV exposure patterns, and early photoaging indicators. Generates scientifically backed visual diagnostics for enhanced preventive care."
                accentColor="#7CFF4F"
              />

              <FeatureCard
                icon="📝"
                title="AI Script Generator with Auto Prompter"
                badge="AI-Assisted Consultation Intelligence"
                description="Streamlines patient interactions by generating intelligent consultation scripts and providing real-time prompting assistance. Improves communication efficiency and documentation quality during clinical discussions."
                accentColor="#4F8BFF"
              />

              <FeatureCard
                icon="🎤"
                title="Voice to Prescription & Clinical Notes"
                badge="AI-Powered Medical Documentation"
                description="AI-driven voice transcription platform converting doctor-patient consultations into structured prescriptions and clinical notes in real time. Reduces documentation effort and improves prescription accuracy with EMR integration."
                accentColor="#7A5CFF"
              />
            </div>
          </div>

          {/* Team Stats */}
          <div className="mt-[88px] grid gap-[24px] sm:grid-cols-3">
            {[
              { value: "28+", label: "Years Combined Experience", sub: "in enterprise AI" },
              { value: "100+", label: "POCs Delivered", sub: "across industries" },
              { value: "47", label: "Countries", sub: "global presence" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="relative overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#0a0a0a]/[0.9] backdrop-blur-[24px] p-[32px] text-center"
              >
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7CFF4F]/40 to-transparent" />
                <div className="font-[750] tracking-[-0.03em] leading-[0.9] text-[48px] text-[#7CFF4F]">
                  {stat.value}
                </div>
                <div className="mt-[14px] font-[600] tracking-[-0.015em] text-[16px] leading-[1.25]">
                  {stat.label}
                </div>
                <div className="mt-[6px] text-[13px] font-[450] leading-[1.4] text-white/55 tracking-[-0.01em]">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="company" className="relative py-[120px] lg:py-[160px]">
        <style>{`
          @keyframes smokeIn {
            0%   { opacity: 0; filter: blur(18px); transform: scale(1.04) translateY(10px); }
            100% { opacity: 1; filter: blur(0px);  transform: scale(1)    translateY(0px); }
          }
          @keyframes smokeOut {
            0%   { opacity: 1; filter: blur(0px);  transform: scale(1)    translateY(0px); }
            100% { opacity: 0; filter: blur(18px); transform: scale(0.96) translateY(-10px); }
          }
          .smoke-in  { animation: smokeIn  0.7s cubic-bezier(0.16,1,0.3,1) forwards; }
          .smoke-out { animation: smokeOut 0.5s cubic-bezier(0.4,0,1,1)    forwards; }
        `}</style>

        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-[720] leading-[1.02] tracking-[-0.03em] text-[clamp(42px,6vw,80px)]">
              Trusted by <span className="text-white/60">Industry Leaders</span>
            </h2>
          </div>

          <div className="relative mx-auto mt-[88px] max-w-[800px]">
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0a0a0a]/[0.9] backdrop-blur-[40px] p-[48px] lg:p-[64px] min-h-[260px]">
              {/* Ambient glow that shifts with active testimonial */}
              <div className="pointer-events-none absolute inset-0 rounded-[28px] transition-all duration-1000">
                <div className="absolute -top-[60px] -left-[60px] h-[200px] w-[200px] rounded-full bg-[#7CFF4F]/[0.06] blur-[80px]" />
                <div className="absolute -bottom-[60px] -right-[60px] h-[200px] w-[200px] rounded-full bg-[#4F8BFF]/[0.05] blur-[80px]" />
              </div>

              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`${
                    index === activeTestimonial
                      ? "smoke-in relative z-10"
                      : "smoke-out absolute inset-[48px] lg:inset-[64px] z-0 pointer-events-none"
                  }`}
                >
                  {/* Quote mark */}
                  <div className="mb-[20px] text-[64px] leading-none font-[800] text-[#7CFF4F]/[0.15] select-none">"</div>

                  <div className="mb-[32px] text-[20px] leading-[1.7] font-[450] tracking-[-0.01em] text-white/90">
                    {testimonial.quote}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-[24px]">
                    <div className="flex items-center gap-[14px]">
                      <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] border border-[#7CFF4F]/[0.2] bg-[#7CFF4F]/[0.08] text-[11px] font-[700] tracking-[0.02em] text-[#7CFF4F]">
                        {testimonial.logo}
                      </div>
                      <div className="text-[15px] font-[600] tracking-[-0.01em]">{testimonial.company}</div>
                    </div>
                    {/* Star rating */}
                    <div className="flex gap-[4px]">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#7CFF4F" className="opacity-80">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination dots */}
            <div className="mt-[32px] flex justify-center gap-[12px]">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-[8px] rounded-full transition-all duration-500 ${
                    index === activeTestimonial
                      ? "w-[32px] bg-[#7CFF4F] shadow-[0_0_8px_rgba(124,255,79,0.6)]"
                      : "w-[8px] bg-white/[0.2] hover:bg-white/[0.4]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/[0.06] bg-[#080808]/[0.6] backdrop-blur-[20px] py-[64px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="grid gap-[48px] lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-[14px] mb-[20px]">
                <div className="relative">
                  <div className="absolute inset-0 rounded-[12px] bg-[#7CFF4F] blur-[14px] opacity-[0.5]" />
                  <div className="relative flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#7CFF4F]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#050505]">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col leading-[1.1]">
                  <span className="text-[17px] font-[650] tracking-[-0.02em]">COACT AI</span>
                  <span className="text-[10px] font-[500] tracking-[0.08em] text-white/45 uppercase">Enterprise Intelligence</span>
                </div>
              </div>
              <p className="text-[14px] leading-[1.6] text-white/60">
                Purpose-built AI platforms for enterprise operations, delivering intelligence across every department.
              </p>
            </div>

            <div>
              <div className="mb-[20px] text-[13px] font-[600] tracking-[0.04em] text-white/90 uppercase">Platforms</div>
              <div className="space-y-[12px]">
                {["Procurement AI", "HR AI", "Product", "VMS", "Marketing AI", "COACT Analyst"].map((item) => (
                  <div key={item}>
                    <a href="#" className="text-[14px] text-white/60 hover:text-[#7CFF4F] transition-colors">
                      {item}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-[20px] text-[13px] font-[600] tracking-[0.04em] text-white/90 uppercase">Company</div>
              <div className="space-y-[12px]">
                {["About", "Careers", "Contact", "Blog", "Press"].map((item) => (
                  <div key={item}>
                    <a href="#" className="text-[14px] text-white/60 hover:text-[#7CFF4F] transition-colors">
                      {item}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-[20px] text-[13px] font-[600] tracking-[0.04em] text-white/90 uppercase">Legal</div>
              <div className="space-y-[12px]">
                {["Privacy", "Terms", "Security", "Compliance"].map((item) => (
                  <div key={item}>
                    <a href="#" className="text-[14px] text-white/60 hover:text-[#7CFF4F] transition-colors">
                      {item}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-[64px] flex flex-col items-center justify-between gap-[24px] border-t border-white/[0.06] pt-[32px] md:flex-row">
            <div className="text-[14px] text-white/50">
              © 2024 COACT AI. All rights reserved.
            </div>
            <div className="flex gap-[24px]">
              {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[14px] text-white/50 hover:text-[#7CFF4F] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
