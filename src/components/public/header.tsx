"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/public/container";
import { PublicNav } from "@/components/public/public-nav";
import { SorLogo } from "@/components/ui/SorLogo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(20,26,36,0.95)" : "rgba(20,26,36,0.8)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderColor: "var(--border-soft)",
      }}
    >
      <a
        href="#conteudo"
        className="absolute left-4 top-2 z-[60] -translate-y-20 rounded-lg bg-[var(--champagne)] px-4 py-2 text-sm font-bold text-[#060709] transition-transform focus-visible:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Container className="grid min-h-18 max-w-[92rem] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Link
          href="/"
          aria-label="SOR ONE — Início"
          className="col-start-1 shrink-0 justify-self-start"
        >
          <SorLogo variant="horizontal" />
        </Link>
        <PublicNav />
      </Container>
    </header>
  );
}
