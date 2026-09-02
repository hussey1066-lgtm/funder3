"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export function useRiskAlerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:4000");

    socket.on("risk:alert", (alert) => {
      setAlerts((prev) => [alert, ...prev]);
    });

    return () => socket.disconnect();
  }, []);

  return alerts;
}


