import { useEffect, useRef } from "react";
import { Client } from "@stomp/stompjs";
import toast from "react-hot-toast";
import { useAppDispatch } from "../store/hooks";
import { addLiveAnomaly } from "../store/anomalySlice";
import { updateServiceHealth } from "../store/servicesSlice";
import { emitSocketStatus } from "./useSocketStatus";
import type { Anomaly, ServiceHealth } from "../data/mockData";

const WS_URL = import.meta.env.VITE_WS_URL;

const SEVERITY_ICONS: Record<string, string> = {
  critical: "🔴",
  warning: "🟡",
  info: "🔵",
};

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#f87171",
  warning: "#fbbf24",
  info: "#60a5fa",
};

export function useAnomalySocket() {
  const dispatch = useAppDispatch();
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    emitSocketStatus("connecting");

    const client = new Client({
      brokerURL: WS_URL,
      reconnectDelay: 5000,

      onConnect: () => {
        emitSocketStatus("connected");
        console.log("[WebSocket] Connected");

        client.subscribe("/topic/anomalies", (msg) => {
          try {
            const anomaly: Anomaly = JSON.parse(msg.body);
            dispatch(addLiveAnomaly(anomaly));
            toast(
              `${SEVERITY_ICONS[anomaly.severity]} ${anomaly.service}\n${anomaly.message}`,
              {
                duration: anomaly.severity === "critical" ? 6000 : 4000,
                style: {
                  background: "rgba(30, 10, 80, 0.95)",
                  backdropFilter: "blur(12px)",
                  color: "#fff",
                  border: `1px solid ${SEVERITY_COLORS[anomaly.severity]}40`,
                  borderLeft: `3px solid ${SEVERITY_COLORS[anomaly.severity]}`,
                  borderRadius: "12px",
                  fontSize: "12px",
                  maxWidth: "360px",
                },
              },
            );
          } catch (e) {
            console.error("[WebSocket] Failed to parse anomaly:", e);
          }
        });

        client.subscribe("/topic/services", (msg) => {
          try {
            const update: Pick<ServiceHealth, "name" | "health" | "latency"> =
              JSON.parse(msg.body);
            dispatch(updateServiceHealth(update));
            if (update.health < 80) {
              toast(`⚠️ ${update.name} health dropped to ${update.health}%`, {
                duration: 5000,
                style: {
                  background: "rgba(30, 10, 80, 0.95)",
                  color: "#fff",
                  border: "1px solid #fbbf2440",
                  borderLeft: "3px solid #fbbf24",
                  borderRadius: "12px",
                  fontSize: "12px",
                },
              });
            }
          } catch (e) {
            console.error("[WebSocket] Failed to parse service update:", e);
          }
        });

        toast("⚡ Connected to anomaly pipeline", {
          duration: 3000,
          style: {
            background: "rgba(30, 10, 80, 0.95)",
            color: "#fff",
            border: "1px solid rgba(167,139,250,0.3)",
            borderLeft: "3px solid #a78bfa",
            borderRadius: "12px",
            fontSize: "12px",
          },
        });
      },

      onDisconnect: () => {
        emitSocketStatus("disconnected");
        console.log("[WebSocket] Disconnected");
        toast("🔌 Disconnected from pipeline", {
          duration: 3000,
          style: {
            background: "rgba(30, 10, 80, 0.95)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            fontSize: "12px",
          },
        });
      },

      onStompError: (frame) => {
        emitSocketStatus("disconnected");
        console.error("[WebSocket] STOMP error:", frame.headers["message"]);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [dispatch]);
}
