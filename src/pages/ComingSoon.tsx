import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ComingSoon() {
  const location = useLocation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 20, 
        y: (e.clientY / window.innerHeight - 0.5) * 20 
      });
    };

    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const getPageTitle = () => {
    const path = location.pathname.replace("/", "");
    const titles: Record<string, string> = {
      "procurement": "Procurement AI",
      "hr": "HR AI",
      "product": "Product",
      "vms": "VMS",
      "marketing": "Marketing & Sales AI"
    };
    return titles[path] || "Platform";
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#7CFF4F]/20 selection:text-[#7CFF4F]" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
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
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 z-[100] w-full border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-[24px]">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-[40px] lg:px-[56px]">
          <Link to="/" className="flex items-center gap-[14px]">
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
          </Link>

          <div className="flex items-center gap-[12px]">
            <Link to="/" className="px-[18px] h-[40px] inline-flex items-center text-[14px] font-[450] tracking-[-0.01em] text-white/70 hover:text-white rounded-full hover:bg-white/[0.04] transition-all">
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Coming Soon Content */}
      <section className="relative pt-[72px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="flex min-h-[calc(100vh-72px)] flex-col items-center justify-center text-center py-[80px]">
            <div className="mb-[28px] inline-flex items-center gap-[10px] rounded-full border border-white/[0.08] bg-white/[0.02] px-[14px] h-[32px] backdrop-blur-[20px]">
              <span className="relative flex h-[6px] w-[6px]">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#7CFF4F] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-[#7CFF4F]" />
              </span>
              <span className="text-[11px] font-[600] tracking-[0.08em] text-white/90 uppercase">Coming Soon</span>
            </div>

            <h1 className="mb-[28px] font-[750] leading-[0.92] tracking-[-0.04em] text-[clamp(56px,8vw,96px)]">
              <span className="block bg-gradient-to-br from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                {getPageTitle()}
              </span>
            </h1>

            <p className="mx-auto mb-[44px] max-w-[720px] text-[20px] leading-[1.65] font-[425] tracking-[-0.01em] text-white/70">
              We're working hard to bring you this platform. Stay tuned for updates!
            </p>

            <Link 
              to="/"
              className="inline-flex items-center gap-[10px] rounded-[14px] bg-[#7CFF4F] px-[28px] h-[52px] text-[15px] font-[600] tracking-[-0.01em] text-[#050505] shadow-[0_0_0_1px_rgba(124,255,79,0.2),0_8px_24px_rgba(124,255,79,0.25)] transition-all hover:bg-[#6DEB3F]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Back to Home</span>
            </Link>

            {/* Decorative elements */}
            <div className="mt-[80px] grid grid-cols-3 gap-[32px] opacity-30">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[120px] w-[120px] rounded-[20px] border border-white/[0.06] bg-white/[0.02] backdrop-blur-[20px]" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
