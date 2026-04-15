import React from "react";
import logoImg from "@/assets/logo.png";

interface LogoProps {
  className?: string;
  showText?: boolean;
  invert?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8", showText = true, invert = false }) => {
  const textColor = invert ? "text-white" : "text-primary";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`h-full aspect-square flex items-center shrink-0 ${invert ? 'brightness-0 invert' : ''}`}>
        <img 
          src={logoImg} 
          alt="River Growth Pathway Microfinance Logo" 
          className="h-full w-auto object-contain"
          loading="eager"
        />
      </div>
      {showText && (
        <span className={`font-serif font-bold text-lg md:text-xl tracking-tight leading-none ${textColor}`}>
          RGP MF
        </span>
      )}
    </div>
  );
};

export default Logo;

