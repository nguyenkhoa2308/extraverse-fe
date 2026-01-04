"use client";

import { useEffect, useState } from "react";

// ============================================
// DORAEMON DECORATIONS
// ============================================
export function DoraemonDecorations() {
  return (
    <>
      {/* Dokodemo Door - Top Right */}
      <div className="fixed top-20 right-8 w-32 h-48 animate-float opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="90" height="140" rx="5" fill="#FF69B4" stroke="#FF1493" strokeWidth="3"/>
          <rect x="15" y="15" width="70" height="120" rx="3" fill="#FFB6C1"/>
          <circle cx="75" cy="75" r="5" fill="#FFD700"/>
          <rect x="20" y="20" width="60" height="50" fill="#87CEEB"/>
          <rect x="20" y="80" width="60" height="50" fill="#87CEEB"/>
        </svg>
      </div>

      {/* Take-copter - Top Left */}
      <div className="fixed top-32 left-12 w-20 h-20 animate-rotate-slow opacity-25 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="45" ry="8" fill="#FF6B6B" stroke="#E55555" strokeWidth="2"/>
          <ellipse cx="50" cy="50" rx="8" ry="45" fill="#FF6B6B" stroke="#E55555" strokeWidth="2"/>
          <circle cx="50" cy="50" r="10" fill="#FFD700" stroke="#FFA500" strokeWidth="2"/>
        </svg>
      </div>

      {/* Dorayaki - Bottom Left */}
      <div className="fixed bottom-32 left-16 w-24 h-16 animate-pulse-slow opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="25" rx="50" ry="20" fill="#D2691E"/>
          <ellipse cx="60" cy="55" rx="50" ry="20" fill="#D2691E"/>
          <ellipse cx="60" cy="40" rx="40" ry="8" fill="#8B0000"/>
        </svg>
      </div>

      {/* Bell - Bottom Right */}
      <div className="fixed bottom-40 right-20 w-16 h-20 animate-float opacity-25 pointer-events-none z-0" style={{ animationDelay: "-2s" }}>
        <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="30" r="25" fill="#FFD700" stroke="#FFA500" strokeWidth="3"/>
          <rect x="25" y="50" width="10" height="15" fill="#FFD700"/>
          <circle cx="30" cy="70" r="8" fill="#FFD700" stroke="#FFA500" strokeWidth="2"/>
          <line x1="30" y1="55" x2="30" y2="62" stroke="#FFA500" strokeWidth="2"/>
        </svg>
      </div>

      {/* Small Bells floating */}
      <div className="fixed top-1/2 right-32 w-8 h-10 animate-float opacity-15 pointer-events-none z-0" style={{ animationDelay: "-1s" }}>
        <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="30" r="25" fill="#FFD700"/>
          <circle cx="30" cy="70" r="8" fill="#FFD700"/>
        </svg>
      </div>

      {/* 4D Pocket pattern - sides */}
      <div className="fixed left-0 top-1/3 w-16 h-32 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0 C30 20 30 100 0 120" fill="#0095DA"/>
        </svg>
      </div>
      <div className="fixed right-0 top-1/3 w-16 h-32 opacity-10 pointer-events-none z-0 scale-x-[-1]">
        <svg viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0 C30 20 30 100 0 120" fill="#0095DA"/>
        </svg>
      </div>
    </>
  );
}

// ============================================
// NARUTO DECORATIONS
// ============================================
export function NarutoDecorations() {
  return (
    <>
      {/* Konoha Leaf Symbol - Top Right */}
      <div className="fixed top-24 right-12 w-28 h-28 animate-float opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 5 C60 25 80 30 90 50 C80 70 60 75 50 95 C40 75 20 70 10 50 C20 30 40 25 50 5" fill="#2E7D32" stroke="#1B5E20" strokeWidth="2"/>
          <path d="M50 20 L50 80 M30 50 L70 50" stroke="#1B5E20" strokeWidth="3"/>
          <circle cx="50" cy="50" r="8" fill="#1B5E20"/>
        </svg>
      </div>

      {/* Kunai - Top Left */}
      <div className="fixed top-40 left-8 w-8 h-32 animate-float opacity-25 pointer-events-none z-0 rotate-45" style={{ animationDelay: "-1.5s" }}>
        <svg viewBox="0 0 30 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 0 L25 40 L20 45 L20 90 L25 95 L15 120 L5 95 L10 90 L10 45 L5 40 Z" fill="#4A4A4A" stroke="#333" strokeWidth="1"/>
          <rect x="12" y="85" width="6" height="20" fill="#8B4513"/>
        </svg>
      </div>

      {/* Shuriken - Bottom Right */}
      <div className="fixed bottom-32 right-16 w-24 h-24 animate-rotate-slow opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" fill="#4A4A4A" stroke="#333" strokeWidth="2"/>
          <circle cx="50" cy="50" r="8" fill="#666"/>
        </svg>
      </div>

      {/* Scroll - Bottom Left */}
      <div className="fixed bottom-24 left-12 w-32 h-20 animate-pulse-slow opacity-15 pointer-events-none z-0">
        <svg viewBox="0 0 140 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="15" width="100" height="50" fill="#F5DEB3" stroke="#D2691E" strokeWidth="2"/>
          <circle cx="15" cy="40" r="12" fill="#D2691E"/>
          <circle cx="125" cy="40" r="12" fill="#D2691E"/>
          <line x1="35" y1="30" x2="105" y2="30" stroke="#8B4513" strokeWidth="2"/>
          <line x1="35" y1="45" x2="105" y2="45" stroke="#8B4513" strokeWidth="2"/>
        </svg>
      </div>

      {/* Rasengan effect - floating */}
      <div className="fixed top-1/2 left-20 w-16 h-16 animate-pulse-slow opacity-15 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="url(#rasengan)" opacity="0.8"/>
          <defs>
            <radialGradient id="rasengan">
              <stop offset="0%" stopColor="#00BFFF"/>
              <stop offset="100%" stopColor="#0066CC"/>
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Orange stripes on sides (Naruto's outfit) */}
      <div className="fixed left-0 top-0 w-4 h-full opacity-10 pointer-events-none z-0 bg-gradient-to-b from-orange-500 via-transparent to-orange-500"/>
      <div className="fixed right-0 top-0 w-4 h-full opacity-10 pointer-events-none z-0 bg-gradient-to-b from-orange-500 via-transparent to-orange-500"/>
    </>
  );
}

// ============================================
// ONE PIECE DECORATIONS
// ============================================
export function OnePieceDecorations() {
  return (
    <>
      {/* Straw Hat - Top Right */}
      <div className="fixed top-20 right-8 w-36 h-24 animate-float opacity-25 pointer-events-none z-0">
        <svg viewBox="0 0 150 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="75" cy="70" rx="70" ry="15" fill="#F4A460" stroke="#D2691E" strokeWidth="3"/>
          <path d="M25 70 Q75 20 125 70" fill="#F5DEB3" stroke="#D2691E" strokeWidth="3"/>
          <rect x="20" y="55" width="110" height="12" fill="#DC143C"/>
        </svg>
      </div>

      {/* Jolly Roger - Top Left */}
      <div className="fixed top-32 left-8 w-28 h-28 animate-pulse-slow opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="40" r="30" fill="white" stroke="#333" strokeWidth="3"/>
          <circle cx="40" cy="35" r="5" fill="#333"/>
          <circle cx="60" cy="35" r="5" fill="#333"/>
          <path d="M35 50 Q50 60 65 50" stroke="#333" strokeWidth="3" fill="none"/>
          <rect x="20" y="70" width="60" height="8" fill="white" stroke="#333" strokeWidth="2"/>
          <rect x="45" y="65" width="10" height="30" fill="white" stroke="#333" strokeWidth="2"/>
        </svg>
      </div>

      {/* Anchor - Bottom Left */}
      <div className="fixed bottom-24 left-16 w-20 h-28 animate-float opacity-20 pointer-events-none z-0" style={{ animationDelay: "-2s" }}>
        <svg viewBox="0 0 80 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="15" r="10" stroke="#4A4A4A" strokeWidth="4" fill="none"/>
          <rect x="37" y="20" width="6" height="60" fill="#4A4A4A"/>
          <path d="M10 90 Q40 70 70 90" stroke="#4A4A4A" strokeWidth="6" fill="none"/>
          <rect x="20" y="45" width="40" height="6" fill="#4A4A4A"/>
        </svg>
      </div>

      {/* Devil Fruit - Bottom Right */}
      <div className="fixed bottom-32 right-20 w-20 h-24 animate-pulse-slow opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="60" rx="30" ry="35" fill="#9370DB"/>
          <path d="M30 60 Q40 40 50 60" stroke="#4B0082" strokeWidth="3" fill="none"/>
          <path d="M25 70 Q40 50 55 70" stroke="#4B0082" strokeWidth="3" fill="none"/>
          <ellipse cx="40" cy="20" rx="8" ry="12" fill="#228B22"/>
          <rect x="38" y="28" width="4" height="10" fill="#8B4513"/>
        </svg>
      </div>

      {/* Wave patterns on sides */}
      <div className="fixed left-0 bottom-0 w-full h-20 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0 40 Q100 0 200 40 T400 40 T600 40 T800 40 T1000 40 T1200 40 V80 H0 Z" fill="#0066CC"/>
        </svg>
      </div>
    </>
  );
}

// ============================================
// DRAGON BALL DECORATIONS
// ============================================
export function DragonBallDecorations() {
  return (
    <>
      {/* 4-Star Dragon Ball - Top Right */}
      <div className="fixed top-24 right-12 w-28 h-28 animate-pulse-slow opacity-30 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" fill="url(#dragonball)" stroke="#FF6B00" strokeWidth="3"/>
          <circle cx="35" cy="35" r="6" fill="#DC143C"/>
          <circle cx="65" cy="35" r="6" fill="#DC143C"/>
          <circle cx="35" cy="65" r="6" fill="#DC143C"/>
          <circle cx="65" cy="65" r="6" fill="#DC143C"/>
          <defs>
            <radialGradient id="dragonball">
              <stop offset="0%" stopColor="#FFD700"/>
              <stop offset="100%" stopColor="#FF8C00"/>
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Nimbus Cloud - Top Left */}
      <div className="fixed top-40 left-8 w-36 h-20 animate-float opacity-25 pointer-events-none z-0">
        <svg viewBox="0 0 150 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="40" ry="25" fill="#FFD700"/>
          <ellipse cx="90" cy="45" rx="35" ry="22" fill="#FFD700"/>
          <ellipse cx="120" cy="50" rx="25" ry="18" fill="#FFD700"/>
          <ellipse cx="70" cy="35" rx="30" ry="20" fill="#FFEC8B"/>
        </svg>
      </div>

      {/* Power Pole - Left side */}
      <div className="fixed left-4 top-1/4 w-4 h-64 opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 20 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="0" width="10" height="300" fill="#DC143C"/>
          <rect x="2" y="0" width="16" height="20" fill="#FFD700"/>
          <rect x="2" y="280" width="16" height="20" fill="#FFD700"/>
        </svg>
      </div>

      {/* Ki Blast - Bottom Right */}
      <div className="fixed bottom-32 right-16 w-24 h-24 animate-pulse-slow opacity-20 pointer-events-none z-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="url(#kiblast)" opacity="0.8"/>
          <circle cx="50" cy="50" r="25" fill="url(#kiblast2)" opacity="0.9"/>
          <defs>
            <radialGradient id="kiblast">
              <stop offset="0%" stopColor="#87CEEB"/>
              <stop offset="100%" stopColor="#0066CC" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="kiblast2">
              <stop offset="0%" stopColor="#FFFFFF"/>
              <stop offset="100%" stopColor="#87CEEB"/>
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Shenron silhouette - Bottom */}
      <div className="fixed bottom-0 left-1/4 w-1/2 h-32 opacity-5 pointer-events-none z-0">
        <svg viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80 Q50 20 100 60 T200 40 T300 70 T400 50" stroke="#228B22" strokeWidth="20" fill="none"/>
        </svg>
      </div>
    </>
  );
}

// ============================================
// FLOATING PARTICLES COMPONENT
// ============================================
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export function FloatingParticles({ color = "#596FB7", count = 15 }: { color?: string; count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: color,
            opacity: 0.1,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================
// THEME DECORATOR SELECTOR
// ============================================
export function ThemeDecorator({ slug }: { slug: string }) {
  switch (slug) {
    case "doraemon":
      return (
        <>
          <DoraemonDecorations />
          <FloatingParticles color="#0095DA" count={12} />
        </>
      );
    case "naruto":
      return (
        <>
          <NarutoDecorations />
          <FloatingParticles color="#FF6B00" count={10} />
        </>
      );
    case "one-piece":
      return (
        <>
          <OnePieceDecorations />
          <FloatingParticles color="#D63031" count={12} />
        </>
      );
    case "dragon-ball":
      return (
        <>
          <DragonBallDecorations />
          <FloatingParticles color="#FFD700" count={15} />
        </>
      );
    default:
      return <FloatingParticles color="#596FB7" count={8} />;
  }
}
