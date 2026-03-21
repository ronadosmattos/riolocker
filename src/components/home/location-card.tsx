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
        <div className="grid-stack" style={{ gap: 10 }}>
          <strong>Rio Locker em Copacabana</strong>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            Unidade única dentro de galeria com segurança monitorada, em área prática para quem
            está em trânsito no Rio de Janeiro.
          </p>
        </div>

        <div className="info-strip">
          {status === "success" && distance !== null ? (
            <p style={{ margin: 0 }}>
              Você está a aproximadamente <strong>{distance.toFixed(1)} km</strong> da unidade.
            </p>
          ) : status === "loading" ? (
            <p style={{ margin: 0 }}>Buscando sua localização aproximada...</p>
          ) : (
            <p style={{ margin: 0 }}>
              Localização fixa da versão teste: Copacabana, Rio de Janeiro, próxima à orla.
            </p>
          )}
        </div>

        {status === "fallback" ? (
          <p className="muted-text" style={{ margin: 0, lineHeight: 1.6 }}>
            A localização do navegador não foi liberada. O protótipo continua usando a
            referência fixa da unidade em Copacabana.
          </p>
        ) : null}

        <div className="step-actions">
          <PrimaryButton variant="secondary" onClick={handleLocationRequest}>
            Usar minha localização
          </PrimaryButton>
          <PrimaryButton href={destinationUrl}>Como chegar</PrimaryButton>
        </div>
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
