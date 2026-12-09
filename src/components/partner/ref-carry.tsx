"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Empfehlungscode aus dem Link (/r/CODE → /partner?code=CODE) bis zur Registrierung mitnehmen.
 * Nur im Arbeitsspeicher der Seite, kein Cookie und kein Browser-Speicher.
 */
let rememberedCode: string | null = null;
export const referralCode = () => {
  const fromUrl = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("code") : null;
  return (fromUrl ?? rememberedCode)?.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16) || null;
};

export function RefCarry() {
  const pathname = usePathname();
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("code");
    if (c) rememberedCode = c;
  }, [pathname]);
  return null;
}
