"use client";

import { useState } from "react";
import { calculateDistanceInKm } from "@/lib/geo";
import { PrimaryButton } from "@/components/shared/primary-button";

type LocationCardProps = {
  embedded?: boolean;
};

const destinationUrl =
  "https://www.google.com/maps/search/?api=1&query=Rio+Locker+Copacabana+Rio+de+Janeiro";

export function LocationCard({ embedded = false }: LocationCardProps) {
  const [distance, setDistance] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "fallback">("idle");

  const handleLocationRequest = () => {
    if (!navigator.geolocation) {
      setStatus("fallback");
      return;
    }

    setStatus("loading");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextDistance = calculateDistanceInKm(
          position.coords.latitude,
          position.coords.longitude,
        );

        setDistance(nextDistance);
        setStatus("success");
      },
      () => {
        setStatus("fallback");
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
      },
    );
  };

  return (
    <div className={embedded ? "location-panel location-panel-embedded" : "location-panel"}>
      <div className="location-copy">
        {!embedded ? (
          <>
            <div className="grid-stack" style={{ gap: 10 }}>
              <strong>Rio Locker em Copacabana</strong>
              <p style={{ margin: 0, lineHeight: 1.6 }}>
                Unidade única dentro de galeria com segurança monitorada, próxima à orla e em
                uma região prática para chegadas, passeios e conexões.
              </p>
            </div>

            <div className="info-strip">
              {status === "success" && distance !== null ? (
                <p style={{ margin: 0 }}>
                  Você está a aproximadamente <strong>{distance.toFixed(1)} km</strong> da
                  unidade.
                </p>
              ) : status === "loading" ? (
                <p style={{ margin: 0 }}>Buscando sua localização aproximada...</p>
              ) : (
                <p style={{ margin: 0 }}>
                  Copacabana, Rio de Janeiro, próxima à orla e com acesso simples para quem está
                  em trânsito pelo bairro.
                </p>
              )}
            </div>

            {status === "fallback" ? (
              <p className="muted-text" style={{ margin: 0, lineHeight: 1.6 }}>
                A localização do navegador não foi liberada. Você ainda pode seguir usando a
                referência fixa da unidade em Copacabana.
              </p>
            ) : null}
          </>
        ) : null}

        <div className="step-actions">
          <PrimaryButton variant="secondary" onClick={handleLocationRequest}>
            Usar a minha localização
          </PrimaryButton>
          <PrimaryButton href={destinationUrl}>Como chegar</PrimaryButton>
        </div>

        {embedded && (status === "success" || status === "loading" || status === "fallback") ? (
          <div className="location-status-text">
            {status === "success" && distance !== null
              ? `Você está a aproximadamente ${distance.toFixed(1)} km da unidade.`
              : status === "loading"
                ? "Buscando sua localização aproximada..."
                : "A localização do navegador não foi liberada. Você ainda pode seguir com a referência da unidade."}
          </div>
        ) : null}
      </div>

      <div className="map-preview" aria-hidden="true">
        <div className="map-grid" />
        <div className="map-pin">
          <span>Rio Locker</span>
          <strong>Copacabana</strong>
        </div>
      </div>
    </div>
  );
}
