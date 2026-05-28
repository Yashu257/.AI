import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "hover" | "glow";
  accentColor?: string;
  onClick?: () => void;
}

export function Card({ 
  children, 
  className = "", 
  variant = "default",
  accentColor = "#7CFF4F",
  onClick 
}: CardProps) {
  const baseStyles = "relative overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#0a0a0a]/[0.9] backdrop-blur-[24px] p-[32px] transition-all duration-300 min-h-[320px] flex flex-col";
  
  const variantStyles = {
    default: "",
    hover: "hover:border-white/[0.13] hover:bg-[#0e0e0e]/[0.95] hover:-translate-y-[2px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]",
    glow: `hover:border-[${accentColor}]/[0.3] hover:-translate-y-[3px]`
  };

  const cursorStyle = onClick ? "cursor-pointer" : "";

  return (
    <div 
      className={`${baseStyles} ${variantStyles[variant]} ${cursorStyle} ${className}`}
      onClick={onClick}
    >
      {/* Top gradient line */}
      <div 
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          backgroundImage: `linear-gradient(to right, transparent, ${accentColor}40, transparent)`
        }}
      />
      
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-transparent"
          style={{
            background: `linear-gradient(to bottom right, ${accentColor}03, transparent, transparent)`
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}

interface PlatformCardProps {
  icon: string;
  title: string;
  items: string[];
  onClick?: () => void;
  accentColor?: string;
}

export function PlatformCard({ icon, title, items, onClick, accentColor = "#7CFF4F" }: PlatformCardProps) {
  return (
    <div className="group h-full" onClick={onClick}>
      <Card variant="hover" className="h-full !min-h-[380px] cursor-pointer" accentColor={accentColor}>
        <div className="mb-[22px] flex items-start justify-between">
          <div className="relative">
            <div 
              className="absolute inset-0 rounded-[16px] blur-[14px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ backgroundColor: `${accentColor}20` }}
            />
            <div 
              className="relative flex h-[56px] w-[56px] items-center justify-center rounded-[16px] text-[28px] ring-1 ring-white/[0.06] transition-all duration-500"
              style={{ 
                backgroundColor: `${accentColor}14`,
                boxShadow: `0 0 0 1px ${accentColor}40`
              }}
            >
              {icon}
            </div>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white/30 transition-all duration-500 group-hover:translate-x-[2px] group-hover:translate-y-[-2px] group-hover:text-[#7CFF4F]">
            <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h3 className="mb-[14px] text-[20px] font-[650] leading-[1.2] tracking-[-0.01em] transition-colors duration-500 group-hover:text-[#7CFF4F]">
          {title}
        </h3>

        <ul className="space-y-[10px] flex-1">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-[10px] text-[14px] leading-[1.5] text-white/60 transition-colors duration-500 group-hover:text-white/80">
              <span className="mt-[5px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#7CFF4F]/60" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-[24px] flex items-center gap-[8px] text-[13px] font-[500] text-white/40 transition-all duration-500 group-hover:text-[#7CFF4F]">
          <span>Learn more</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform duration-500 group-hover:translate-x-[3px]">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </Card>
    </div>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  badge?: string;
  accentColor?: string;
}

export function FeatureCard({ icon, title, description, badge, accentColor = "#7CFF4F" }: FeatureCardProps) {
  return (
    <div className="group h-full">
      <Card variant="glow" className="h-full !min-h-[340px]" accentColor={accentColor}>
        <div className="mb-[16px] text-[32px]">{icon}</div>
        
        {badge && (
          <div 
            className="mb-[12px] inline-flex items-center gap-[10px] rounded-full px-[14px] h-[28px] ring-1"
            style={{ 
              backgroundColor: `${accentColor}14`,
              boxShadow: `0 0 0 1px ${accentColor}33`
            }}
          >
            <span 
              className="text-[11px] font-[650] tracking-[0.02em] uppercase"
              style={{ color: accentColor }}
            >
              {badge}
            </span>
          </div>
        )}
        
        <h4 className="mb-[8px] text-[18px] font-[620] tracking-[-0.01em]">{title}</h4>
        
        <p className="text-[14px] leading-[1.6] font-[450] tracking-[-0.01em] text-white/65 flex-1">
          {description}
        </p>
      </Card>
    </div>
  );
}

interface IndustryCardProps {
  name: string;
  onClick?: () => void;
}

export function IndustryCard({ name, onClick }: IndustryCardProps) {
  return (
    <a
      href="#"
      onClick={onClick}
      className="group relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#0a0a0a]/[0.85] p-[24px] backdrop-blur-[20px] transition-all duration-300 hover:border-[#7CFF4F]/[0.4] hover:bg-[#0f0f0f]/[0.95] hover:-translate-y-[3px] hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)] min-h-[100px] flex items-center"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7CFF4F]/[0.06] via-transparent to-[#4F8BFF]/[0.04]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7CFF4F]/70 to-transparent" />
      </div>
      <div className="relative flex items-center justify-between w-full">
        <div>
          <div className="font-[600] tracking-[-0.015em] text-[18px] leading-[1.2] group-hover:text-[#7CFF4F] transition-colors">
            {name}
          </div>
          <div className="mt-[6px] text-[12px] font-[450] text-white/45 tracking-[-0.01em]">
            Enterprise deployment
          </div>
        </div>
        <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02] text-white/40 group-hover:border-[#7CFF4F]/[0.5] group-hover:bg-[#7CFF4F]/[0.1] group-hover:text-[#7CFF4F] transition-all duration-300">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-6 -right-6 h-[72px] w-[72px] rounded-full bg-[#7CFF4F]/[0.08] blur-[24px] opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}
