import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { FeatureCard } from "../components/Card";
import ParticleImage from "../components/ParticleImage";
import Testimonials from "../components/Testimonials";
import transportImg from "../assests/transport_HD.png";
import preschoolImg from "../assests/Preschool_HD.png";
import manufacturingImg from "../assests/Manufacturing_HD.png";
import retailImg from "../assests/Retail_HD.png";
import healthcareImg from "../assests/Healthcare_HD.png";
import heroImage from "../assests/VMS.png";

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

export default function VMS() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [heroRef, heroInView] = useInView(0.1);
  const [whyRef, whyInView] = useInView(0.2);
  const [industriesRef, industriesInView] = useInView(0.2);
  const [featuresRef, featuresInView] = useInView(0.2);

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

  const industries = [
    { name: "Transport and Logistics", image: transportImg },
    { name: "Preschool", image: preschoolImg },
    { name: "Retail", image: retailImg },
    { name: "Healthcare", image: healthcareImg },
    { name: "Manufacturing", image: manufacturingImg },
  ];

  const features = [
    { icon: "📊", title: "Centralized Dashboard", description: "CCTV Network Management with customizable viewing layouts" },
    { icon: "🎥", title: "Remote Control", description: "Camera activation/deactivation with rewind capability" },
    { icon: "🔐", title: "Role-Based Access", description: "Secure access control for different user levels" },
    { icon: "📱", title: "Universal Access", description: "Feed access across all devices including mobile" },
    { icon: "🔒", title: "End-to-End Encryption", description: "Complete feed encryption for maximum security" },
    { icon: "☁️", title: "Flexible Deployment", description: "Cloud-based and on-premise options available" },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#7CFF4F]/20 selection:text-[#7CFF4F]" style={{ fontFamily: "'Instrument Sans', system-ui, sans-serif" }}>
      <style>{`
        @keyframes scroll-horizontal {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-380px * 5 - 24px * 5)); }
        }
      `}</style>

      {/* Global Background Effects */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[#000000]" />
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
      <nav className="fixed top-0 z-[100] w-full bg-transparent backdrop-blur-[20px] border-b border-white/[0.06]">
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
            <Link to="/" className="px-[18px] h-[40px] inline-flex items-center text-[14px] font-[500] text-white/70 hover:text-white rounded-full hover:bg-white/[0.05] transition-all">
              Back to Home
            </Link>
            <button className="px-[22px] h-[40px] rounded-full bg-[#7CFF4F] text-[#050505] text-[14px] font-semibold hover:bg-[#6DEB3F] hover:shadow-[0_0_20px_rgba(124,255,79,0.3)] transition-all">
              Demo Meeting
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef as any} className="relative pt-[72px] overflow-hidden min-h-screen">
        {/* Background with hero image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#000000]" />
          <div className="absolute right-0 top-0 bottom-0 w-[60%]">
            <img 
              src={heroImage} 
              alt="COACT VMS - Video Management System"
              className="h-full w-full object-cover object-center"
              style={{ objectPosition: 'center center' }}
            />
          </div>
          {/* Gradient overlay to blend image with background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000] from-30% via-[#000000]/60 via-50% to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="flex min-h-[calc(100vh-72px)] items-center py-[80px] lg:py-[96px]">
            
            {/* Left Content */}
            <div className={`max-w-[580px] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[24px]'}`}>
              <div className="mb-[28px] inline-flex items-center gap-[10px] rounded-full border border-white/[0.12] bg-white/[0.05] px-[14px] h-[32px] backdrop-blur-[20px]">
                <span className="relative flex h-[6px] w-[6px]">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#7CFF4F] opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-[#7CFF4F]" />
                </span>
                <span className="text-[11px] font-[600] tracking-[0.08em] text-white/90 uppercase">VIDEO MANAGEMENT SYSTEM</span>
              </div>

              <h1 className="mb-[28px] font-[750] leading-[1] tracking-[-0.04em] text-[clamp(48px,7vw,72px)]">
                <span className="block text-white">COACT</span>
                <span className="block bg-gradient-to-r from-[#7CFF4F] to-[#5ED32F] bg-clip-text text-transparent">VMS</span>
              </h1>

              <p className="mb-[44px] max-w-[480px] text-[16px] leading-[1.7] font-[425] tracking-[-0.01em] text-white/70">
                An adaptable and intelligent CCTV Video Management System, designed to revolutionize your security operations. Addressing the challenge of managing huge volumes of video data from CCTV networks, our solution delivers <span className="text-white font-[550]">efficient, scalable, and secure monitoring</span> for organizations or institutions of any size.
              </p>

              <div className="mb-[48px] rounded-[16px] border border-[#7CFF4F]/[0.2] bg-[#7CFF4F]/[0.04] backdrop-blur-[20px] px-[24px] py-[16px] rounded-[16px]">
                <p className="text-[18px] font-[600] tracking-[-0.01em] text-[#7CFF4F]">
                  Go beyond sight, gain true vision!
                </p>
              </div>

              <div className="flex flex-wrap gap-[14px]">
                <button className="inline-flex items-center gap-[10px] rounded-[12px] bg-[#7CFF4F] px-[28px] h-[50px] text-[15px] font-[600] tracking-[-0.01em] text-[#050505] shadow-[0_0_0_1px_rgba(124,255,79,0.2),0_8px_24px_rgba(124,255,79,0.25)] transition-all hover:bg-[#6DEB3F]">
                  <span>Get Started</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button className="inline-flex items-center gap-[10px] rounded-[12px] border border-white/[0.12] bg-transparent px-[28px] h-[50px] text-[15px] font-[500] tracking-[-0.01em] text-white transition-all hover:bg-white/[0.05]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M10 8l6 4-6 4V8z" fill="currentColor"/>
                  </svg>
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section ref={whyRef as any} className="relative py-[100px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <h2 className={`mb-[48px] text-center font-semibold leading-[1.0] tracking-tighter text-[clamp(32px,5vw,56px)] bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent transition-all duration-1000 ${whyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            Why Choose <span className="bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent">COACT VMS</span>?
          </h2>

          <div className="grid gap-[24px] md:grid-cols-3">
            {[
              { title: "Minimal manpower and bandwidth cost", icon: "💰" },
              { title: "Highly user friendly interface", icon: "✨" },
              { title: "Enables fast and proactive decision making which results in preventive rather than reactive measures", icon: "⚡" },
            ].map((benefit, index) => (
              <div key={index} className={`transition-all duration-700 ${whyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[28px]'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <FeatureCard icon={benefit.icon} title={benefit.title} description="" accentColor="#7CFF4F" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section with Horizontal Scroll */}
      <section ref={industriesRef as any} className="relative py-[80px] overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <h2 className={`mb-[48px] text-center font-semibold leading-[1.0] tracking-tighter text-[clamp(32px,5vw,56px)] bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent transition-all duration-1000 ${industriesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            Industries Serviced <span className="text-white/60">So Far</span>
          </h2>

          {/* Horizontal scrolling container */}
          <div className="relative">
            {/* Gradient overlays for fade effect */}
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[120px] bg-gradient-to-r from-[#050505] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[120px] bg-gradient-to-l from-[#050505] to-transparent" />
            
            {/* Scrolling wrapper */}
            <div className="flex gap-[24px] animate-[scroll-horizontal_30s_linear_infinite] hover:[animation-play-state:paused]">
              {/* First set of images */}
              {industries.map((industry, index) => (
                <div 
                  key={`first-${index}`}
                  className={`group relative flex-shrink-0 w-[380px] overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] backdrop-blur-[24px] transition-all duration-700 hover:border-white/[0.13] hover:-translate-y-[6px] hover:shadow-[0_24px_60px_rgba(124,255,79,0.15)] ${industriesInView ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.95]'}`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden relative bg-[#0a0a0a]">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700 z-10" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#7CFF4F]/20 via-transparent to-[#4F8BFF]/20 animate-pulse" style={{ animationDuration: '3s' }} />
                    </div>
                    <img 
                      src={industry.image} 
                      alt={industry.name}
                      className="h-full w-full object-cover transition-all duration-[800ms] ease-out group-hover:scale-110 group-hover:rotate-[1deg] group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms]" />
                    </div>
                  </div>
                  <div className="p-[24px] relative">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[18px] font-[600] tracking-[-0.01em] transition-colors duration-500 group-hover:text-[#7CFF4F]">
                        {industry.name}
                      </h3>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white/30 transition-all duration-500 group-hover:text-[#7CFF4F] group-hover:translate-x-[3px] group-hover:translate-y-[-3px]">
                        <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="mt-[12px] h-[2px] w-0 bg-gradient-to-r from-[#7CFF4F] to-[#4F8BFF] transition-all duration-500 group-hover:w-full" />
                  </div>
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[0px] border-r-[0px] border-t-[#7CFF4F]/40 border-r-transparent transition-all duration-500 group-hover:border-t-[40px] group-hover:border-r-[40px]" />
                </div>
              ))}
              
              {/* Duplicate set for seamless loop */}
              {industries.map((industry, index) => (
                <div 
                  key={`second-${index}`}
                  className="group relative flex-shrink-0 w-[380px] overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] backdrop-blur-[24px] transition-all duration-700 hover:border-white/[0.13] hover:-translate-y-[6px] hover:shadow-[0_24px_60px_rgba(124,255,79,0.15)]"
                >
                  <div className="aspect-[4/3] overflow-hidden relative bg-[#0a0a0a]">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700 z-10" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#7CFF4F]/20 via-transparent to-[#4F8BFF]/20 animate-pulse" style={{ animationDuration: '3s' }} />
                    </div>
                    <img 
                      src={industry.image} 
                      alt={industry.name}
                      className="h-full w-full object-cover transition-all duration-[800ms] ease-out group-hover:scale-110 group-hover:rotate-[1deg] group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms]" />
                    </div>
                  </div>
                  <div className="p-[24px] relative">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[18px] font-[600] tracking-[-0.01em] transition-colors duration-500 group-hover:text-[#7CFF4F]">
                        {industry.name}
                      </h3>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white/30 transition-all duration-500 group-hover:text-[#7CFF4F] group-hover:translate-x-[3px] group-hover:translate-y-[-3px]">
                        <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="mt-[12px] h-[2px] w-0 bg-gradient-to-r from-[#7CFF4F] to-[#4F8BFF] transition-all duration-500 group-hover:w-full" />
                  </div>
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[0px] border-r-[0px] border-t-[#7CFF4F]/40 border-r-transparent transition-all duration-500 group-hover:border-t-[40px] group-hover:border-r-[40px]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef as any} className="relative py-[100px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <h2 className={`mb-[48px] text-center font-semibold leading-[1.0] tracking-tighter text-[clamp(32px,5vw,56px)] bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent transition-all duration-1000 ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            COACT <span className="text-[#7CFF4F]">Customized Features</span>
          </h2>

          <div className="grid gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className={`transition-all duration-700 ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[28px]'}`} style={{ transitionDelay: `${index * 80}ms` }}>
                <FeatureCard icon={feature.icon} title={feature.title} description={feature.description} accentColor="#7CFF4F" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials testimonials={[
        {
          quote: "COACT VMS transformed our 47-camera network into a fully managed, intelligent system. Incident response time dropped by 70% within the first month.",
          company: "Metro Retail Chain",
          role: "Head of Security Operations",
          logo: "RTL"
        },
        {
          quote: "The role-based access and end-to-end encryption gave our compliance team complete confidence. Managing feeds across 6 facilities is now effortless.",
          company: "National Healthcare Group",
          role: "IT Infrastructure Director",
          logo: "HLT"
        },
        {
          quote: "Remote camera control and mobile access changed everything for our logistics hubs. We went from reactive to fully proactive security management.",
          company: "FastTrack Logistics",
          role: "Operations Manager",
          logo: "LOG"
        },
      ]} />

      {/* CTA Section */}
      <section className="relative py-[120px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-white/[0.04] border border-white/[0.1] backdrop-blur-[40px] px-[48px] py-[64px] text-center">
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }} />
            
            <h2 className="relative mb-[24px] font-semibold leading-[1.0] tracking-tighter text-[clamp(32px,5vw,52px)] bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent">
              Ready to Get Started?
            </h2>
            <p className="relative mx-auto mb-[40px] max-w-[500px] text-[17px] leading-[1.65] text-white/50">
              Get in touch with us to revolutionize your security operations
            </p>
            
            <div className="relative flex flex-col items-center gap-[20px] sm:flex-row sm:justify-center">
              <a href="tel:+917314855655" className="inline-flex items-center gap-[10px] rounded-[14px] border border-white/[0.08] bg-white/[0.04] px-[28px] h-[52px] text-[15px] font-[500] tracking-[-0.01em] backdrop-blur-[20px] transition-all hover:bg-white/[0.08]">
                <span>📞</span>
                <span>+91 73148 55655</span>
              </a>
              <button className="inline-flex items-center gap-[10px] rounded-[14px] bg-[#7CFF4F] px-[28px] h-[52px] text-[15px] font-[600] tracking-[-0.01em] text-[#050505] shadow-[0_0_0_1px_rgba(124,255,79,0.2),0_8px_24px_rgba(124,255,79,0.25)] transition-all hover:bg-[#6DEB3F]">
                <span>Demo Meeting</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/[0.08] bg-white/[0.02] backdrop-blur-[20px] py-[40px]">
        <div className="mx-auto max-w-[1440px] px-[40px] lg:px-[56px]">
          <div className="flex flex-col items-center justify-between gap-[24px] md:flex-row">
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
            <div className="text-[13px] text-white/35">
              © Coact.Co.in, All Right Reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
