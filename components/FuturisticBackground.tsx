
'use client';

import { cn } from "@/lib/utils";

type FuturisticBackgroundProps = {
  backgroundImage: string | null;
};

const FuturisticBackground = ({ backgroundImage }: FuturisticBackgroundProps) => {
  return (
    <div 
      className={cn(
        "fixed inset-0 -z-10 h-full w-full flex items-center justify-center overflow-hidden transition-all duration-500",
        !backgroundImage && "bg-black"
      )}
    >
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
      )}
      <svg
        viewBox="0 0 1000 400"
        className="w-full h-auto max-w-4xl absolute opacity-20 animate-float"
        style={{ animationDuration: '30s' }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <text
          x="50%"
          y="50%"
          dy=".35em"
          textAnchor="middle"
          className="font-headline font-bold"
          fontSize="200"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="1"
          style={{ filter: 'url(#glow)' }}
        >
          TAX5
        </text>
      </svg>
      <svg
        viewBox="0 0 1000 400"
        className="w-full h-auto max-w-2xl absolute opacity-10 animate-float2"
        style={{ animationDuration: '35s', animationDelay: '-5s' }}
      >
        <text
          x="50%"
          y="50%"
          dy=".35em"
          textAnchor="middle"
          className="font-headline font-bold"
          fontSize="200"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="1"
          style={{ filter: 'url(#glow)' }}
        >
          TAX5
        </text>
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_50%,hsl(var(--primary)/0.15),transparent)]"></div>
    </div>
  );
};

export default FuturisticBackground;
