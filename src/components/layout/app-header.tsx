import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";

export function AppHeader() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        backdropFilter: "blur(14px)",
        background: "rgba(239, 242, 235, 0.82)",
        borderBottom: "1px solid rgba(20, 49, 77, 0.08)",
      }}
    >
      <PageShell>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 76,
            gap: 16,
          }}
        >
          <Link href="/" aria-label="Ir para a Home do Rio Locker">
            <Image
              src="/brand/logo-rio-locker.svg"
              alt="Rio Locker"
              width={144}
              height={36}
              priority
            />
          </Link>

          <nav aria-label="Navegacao principal">
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <Link
                href="/reserva"
                style={{
                  color: "var(--color-primary)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                Fazer reserva
              </Link>
              <Link
                href="/minha-reserva"
                style={{
                  color: "var(--color-primary)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                Minha reserva
              </Link>
            </div>
          </nav>
        </div>
      </PageShell>
    </header>
  );
}
