import { useState, useEffect } from "react";

type SocketStatus = "connecting" | "connected" | "disconnected";

const STATUS_KEY = "ws_status";

// simple event bus so useAnomalySocket can update this hook
const listeners = new Set<(status: SocketStatus) => void>();

export function emitSocketStatus(status: SocketStatus) {
  listeners.forEach((fn) => fn(status));
}

export function useSocketStatus() {
  const [status, setStatus] = useState<SocketStatus>("connecting");

  useEffect(() => {
    listeners.add(setStatus);
    return () => {
      listeners.delete(setStatus);
    };
  }, []);

  return status;
}
