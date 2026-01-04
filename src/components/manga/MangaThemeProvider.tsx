"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import { MangaTheme, BackgroundElement } from "@/types/manga";

interface MangaThemeContextType {
  theme: MangaTheme;
}

const MangaThemeContext = createContext<MangaThemeContextType | null>(null);

export function useMangaTheme() {
  const context = useContext(MangaThemeContext);
  if (!context) {
    throw new Error("useMangaTheme must be used within MangaThemeProvider");
  }
  return context;
}

interface MangaThemeProviderProps {
  theme: MangaTheme;
  children: ReactNode;
}

export function MangaThemeProvider({ theme, children }: MangaThemeProviderProps) {
  useEffect(() => {
    const root = document.documentElement;

    // Set CSS variables for theme
    root.style.setProperty("--manga-primary", theme.primaryColor);
    root.style.setProperty("--manga-secondary", theme.secondaryColor);
    root.style.setProperty("--manga-accent", theme.accentColor);
    root.style.setProperty("--manga-bg", theme.backgroundColor);
    root.style.setProperty("--manga-text", theme.textColor);
    root.style.setProperty("--manga-muted", theme.mutedColor);

    if (theme.gradient) {
      root.style.setProperty("--manga-gradient", theme.gradient);
    }

    // Cleanup on unmount
    return () => {
      root.style.removeProperty("--manga-primary");
      root.style.removeProperty("--manga-secondary");
      root.style.removeProperty("--manga-accent");
      root.style.removeProperty("--manga-bg");
      root.style.removeProperty("--manga-text");
      root.style.removeProperty("--manga-muted");
      root.style.removeProperty("--manga-gradient");
    };
  }, [theme]);

  return (
    <MangaThemeContext.Provider value={{ theme }}>
      {children}
    </MangaThemeContext.Provider>
  );
}

// Background elements component
interface ThemeBackgroundProps {
  elements?: BackgroundElement[];
}

export function ThemeBackground({ elements }: ThemeBackgroundProps) {
  if (!elements || elements.length === 0) return null;

  const getPositionClasses = (position: BackgroundElement["position"]) => {
    switch (position) {
      case "top-left":
        return "top-4 left-4";
      case "top-right":
        return "top-4 right-4";
      case "bottom-left":
        return "bottom-4 left-4";
      case "bottom-right":
        return "bottom-4 right-4";
      case "center":
        return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
      default:
        return "top-4 right-4";
    }
  };

  const getAnimationClasses = (animation?: BackgroundElement["animation"]) => {
    switch (animation) {
      case "float":
        return "animate-float";
      case "pulse":
        return "animate-pulse-slow";
      case "rotate":
        return "animate-rotate-slow";
      default:
        return "";
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <div
          key={index}
          className={`absolute ${getPositionClasses(element.position)} ${getAnimationClasses(element.animation)}`}
          style={{
            width: element.size,
            height: element.size,
            opacity: element.opacity,
          }}
        >
          <img
            src={element.url}
            alt=""
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

// Custom cursor component
interface CustomCursorStyleProps {
  cursor?: MangaTheme["cursor"];
}

export function CustomCursorStyle({ cursor }: CustomCursorStyleProps) {
  if (!cursor) return null;

  return (
    <style jsx global>{`
      .manga-theme-page {
        cursor: url('${cursor.default}'), auto;
      }
      .manga-theme-page a,
      .manga-theme-page button,
      .manga-theme-page [role="button"],
      .manga-theme-page .cursor-pointer {
        cursor: url('${cursor.pointer}'), pointer;
      }
    `}</style>
  );
}
