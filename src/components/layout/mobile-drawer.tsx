"use client";

import { AuthUser } from "@/types/booking";
import { PrimaryButton } from "@/components/shared/primary-button";

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
};

const generalItems = [
  { label: "Rio Locker Copacabana", href: "/locais/rio-locker-copacabana" },
  { label: "FAQ", href: "/locais/rio-locker-copacabana#faq" },
  { label: "Contatos", href: "/locais/rio-locker-copacabana#contato" },
  { label: "Suporte", href: "https://wa.me/5521999999999" },
  { label: "Idioma", href: "#" },
  { label: "Moeda", href: "#" },
  { label: "Termos e condições", href: "/termos-e-condicoes" },
  { label: "Política de privacidade", href: "/politica-de-privacidade" },
];

export function MobileDrawer({
  isOpen,
  onClose,
  currentUser,
  onLoginClick,
  onLogoutClick,
}: MobileDrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside className="mobile-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div className="avatar-shell">{currentUser ? currentUser.name.charAt(0) : "RL"}</div>
          <div className="grid-stack" style={{ gap: 6 }}>
            <strong>{currentUser ? currentUser.name : "Entre para continuar"}</strong>
            <span className="muted-text">
              {currentUser
                ? currentUser.email
                : "Acesse sua conta para acompanhar reservas e editar dados."}
            </span>
          </div>
        </div>

        {!currentUser ? (
          <PrimaryButton onClick={onLoginClick}>Fazer login</PrimaryButton>
        ) : (
          <div className="drawer-user-links">
            <a href="/minha-reserva">Minha conta</a>
            <a href="/minha-reserva">Reservas</a>
            <button type="button" onClick={onLogoutClick}>
              Sair
            </button>
          </div>
        )}

        <nav className="drawer-nav">
          {generalItems.map((item) =>
            item.href === "#" ? (
              <span key={item.label} className="drawer-nav-item muted-text">
                {item.label}
              </span>
            ) : (
              <a key={item.label} href={item.href} className="drawer-nav-item">
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="drawer-footer muted-text">Rio Locker Web v0.1</div>
      </aside>
    </div>
  );
}
