import { useEffect, useState } from "react";
import { api } from "../api/client";

export function DisplayScreen() {
  const [live, setLive] = useState({
    nowServing: null,
    waiting: [],
    completed: [],
  });

  useEffect(() => {
    const load = () => {
      api.get("/tokens/live").then(setLive);
    };
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, []);

  const { nowServing, waiting, completed } = live;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "24px",
      }}
    >
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "16px" }}>
        Now Serving
      </h1>

      <div
        style={{
          background: "#020617",
          border: "1px solid #1f2937",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        {nowServing ? (
          <>
            <p style={{ fontSize: "13px", color: "#9ca3af" }}>Token</p>
            <p style={{ fontSize: "56px", fontWeight: "800" }}>
              {nowServing.tokenNumber}
            </p>
            <p style={{ marginTop: "8px", fontSize: "18px" }}>
              Service: {nowServing.service?.name} | Counter:{" "}
              {nowServing.counter ?? "-"}
            </p>
          </>
        ) : (
          <p style={{ fontSize: "18px" }}>No one is being served right now.</p>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "20px", marginBottom: "8px" }}>Waiting</h2>
          <div
            style={{
              background: "#020617",
              border: "1px solid #1f2937",
              borderRadius: "12px",
              padding: "12px",
              maxHeight: "260px",
              overflowY: "auto",
            }}
          >
            {waiting.map((t) => (
              <div
                key={t._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "4px 0",
                  borderBottom: "1px solid #111827",
                  fontSize: "16px",
                }}
              >
                <span>{t.tokenNumber}</span>
                <span>{t.service?.code}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", marginBottom: "8px" }}>
            Recently Completed
          </h2>
          <div
            style={{
              background: "#020617",
              border: "1px solid #1f2937",
              borderRadius: "12px",
              padding: "12px",
              maxHeight: "260px",
              overflowY: "auto",
            }}
          >
            {completed.map((t) => (
              <div
                key={t._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "4px 0",
                  borderBottom: "1px solid #111827",
                  fontSize: "16px",
                }}
              >
                <span>{t.tokenNumber}</span>
                <span>{t.service?.code}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
