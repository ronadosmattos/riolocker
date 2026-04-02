"use client";

import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/shared/primary-button";

export function HomeStickyCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow =
        window.innerWidth < 768 && window.scrollY > window.innerHeight * 0.9;
      setIsVisible(shouldShow);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="home-sticky-cta" aria-label="Atalho para reserva">
      <PrimaryButton href="/reserva">Reservar</PrimaryButton>
    </div>
  );
}
