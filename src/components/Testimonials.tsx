import { useState, useEffect } from "react";

interface Testimonial {
  quote: string;
  company: string;
  role: string;
  logo: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="relative py-[120px] lg:py-[160px]">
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
        <div className="mx-auto max-w-[900px] text-center mb-[88px]">
          <div className="mb-[20px] inline-flex items-center gap-[8px] rounded-full border border-white/[0.06] bg-white/[0.02] px-[14px] h-[28px]">
            <div className="h-[5px] w-[5px] rounded-full bg-[#7CFF4F] animate-pulse" />
            <span className="text-[11px] font-[600] tracking-[0.06em] text-white/75 uppercase">Client Stories</span>
          </div>
          <h2 className="font-[720] leading-[1.02] tracking-[-0.03em] text-[clamp(36px,5vw,64px)]">
            Trusted by <span className="text-white/60">Industry Leaders</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-[800px]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0a0a0a]/[0.9] backdrop-blur-[40px] p-[48px] lg:p-[64px] min-h-[280px]">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[28px]">
              <div className="absolute -top-[60px] -left-[60px] h-[200px] w-[200px] rounded-full bg-[#7CFF4F]/[0.06] blur-[80px]" />
              <div className="absolute -bottom-[60px] -right-[60px] h-[200px] w-[200px] rounded-full bg-[#4F8BFF]/[0.05] blur-[80px]" />
            </div>

            {testimonials.map((t, index) => (
              <div
                key={index}
                className={`${
                  index === active
                    ? "smoke-in relative z-10"
                    : "smoke-out absolute inset-[48px] lg:inset-[64px] z-0 pointer-events-none"
                }`}
              >
                {/* Big quote mark */}
                <div className="mb-[16px] text-[64px] leading-none font-[800] text-[#7CFF4F]/[0.15] select-none">"</div>

                <p className="mb-[36px] text-[20px] leading-[1.7] font-[450] tracking-[-0.01em] text-white/90">
                  {t.quote}
                </p>

                <div className="flex items-center justify-between border-t border-white/[0.06] pt-[24px]">
                  <div className="flex items-center gap-[14px]">
                    <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] border border-[#7CFF4F]/[0.2] bg-[#7CFF4F]/[0.08] text-[11px] font-[700] tracking-[0.02em] text-[#7CFF4F]">
                      {t.logo}
                    </div>
                    <div>
                      <div className="text-[15px] font-[600] tracking-[-0.01em]">{t.company}</div>
                      <div className="text-[12px] font-[450] text-white/50 mt-[2px]">{t.role}</div>
                    </div>
                  </div>
                  {/* Stars */}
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
                onClick={() => setActive(index)}
                className={`h-[8px] rounded-full transition-all duration-500 ${
                  index === active
                    ? "w-[32px] bg-[#7CFF4F] shadow-[0_0_8px_rgba(124,255,79,0.6)]"
                    : "w-[8px] bg-white/[0.2] hover:bg-white/[0.4]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
