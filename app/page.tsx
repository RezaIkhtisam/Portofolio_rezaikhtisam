"use client";

import { useState } from "react";
import { Starfield } from "@/components/background/Starfield";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { AutoScrollController } from "@/components/scroll/AutoScrollController";
import { IntroLoadingScreen } from "@/components/intro/IntroLoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030508] text-[#E0F2FE] overflow-x-hidden selection:bg-[#00F0FF] selection:text-[#030508]">
      {/* 1. Cinematic Space Intro / Loading Screen */}
      {!introFinished && (
        <IntroLoadingScreen onComplete={() => setIntroFinished(true)} />
      )}

      {/* 2. Living Cosmic Space Starfield Background */}
      <Starfield />

      {/* 3. Companion Cursor Followers */}
      <CustomCursor />

      {/* 4. Smooth Auto-Scroll HUD Controller */}
      {introFinished && <AutoScrollController />}

      {/* 5. Minimalistic Holographic Navigation Bar */}
      <Navbar />

      {/* 6. Main Portfolio Content Sections */}
      <main className="relative z-10 flex flex-col flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* 7. Futuristic Space Closing Footer */}
      <Footer />
    </div>
  );
}
