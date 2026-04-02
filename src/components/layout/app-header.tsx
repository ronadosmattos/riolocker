"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { BottomSheet } from "@/components/shared/bottom-sheet";
import { PrimaryButton } from "@/components/shared/primary-button";
import { useBooking } from "@/state/booking-context";

export function AppHeader() {
  const { currentUser, signInMock, signOutMock } = useBooking();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoginSheetOpen, setIsLoginSheetOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(currentUser?.email ?? "");

  const handleLogin = () => {
    if (!email.trim()) {
      return;
    }

    signInMock({
      name: name.trim() || "Cliente Rio Locker",
      email: email.trim(),
    });
    setIsLoginSheetOpen(false);
  };

  return (
    <>
      <header className="app-header">
        <PageShell>
          <div className="app-header-row">
            <button
              type="button"
              className="icon-button header-menu-button"
              aria-label="Abrir menu"
              onClick={() => setIsDrawerOpen(true)}
            >
              ☰
            </button>

            <Link href="/" aria-label="Ir para a Home do Rio Locker" className="header-brand">
              <Image
                src="/brand/logo-rio-locker.svg"
                alt="Rio Locker"
                width={144}
                height={36}
                priority
              />
            </Link>

            <nav aria-label="Navegação principal" className="header-nav">
              <Link href="/locais/rio-locker-copacabana">Destino</Link>
              <Link href="/minha-reserva">Minha reserva</Link>
            </nav>

            <div className="header-bag-mark" aria-hidden="true">
              <span className="header-bag-mark-handle" />
            </div>
          </div>
        </PageShell>
      </header>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentUser={currentUser}
        onLoginClick={() => {
          setIsDrawerOpen(false);
          setIsLoginSheetOpen(true);
        }}
        onLogoutClick={() => {
          signOutMock();
          setIsDrawerOpen(false);
        }}
      />

      <BottomSheet
        title="Entrar ou criar conta"
        isOpen={isLoginSheetOpen}
        onClose={() => setIsLoginSheetOpen(false)}
      >
        <div className="grid-stack">
          <PrimaryButton variant="secondary">Continuar com Google</PrimaryButton>
          <div className="field">
            <label htmlFor="header-login-name">Nome</label>
            <input
              id="header-login-name"
              type="text"
              placeholder="Seu nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="header-login-email">Email</label>
            <input
              id="header-login-email"
              type="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <PrimaryButton onClick={handleLogin} disabled={!email.trim()}>
            Continuar
          </PrimaryButton>
        </div>
      </BottomSheet>
    </>
  );
}
