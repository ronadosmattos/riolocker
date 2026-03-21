"use client";

import { useEffect, useState } from "react";
import { formatRemainingTime } from "@/lib/formatters";

type CountdownTimerProps = {
  endAt: string;
};

export function CountdownTimer({ endAt }: CountdownTimerProps) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return <span>{formatRemainingTime(endAt, now)}</span>;
}
