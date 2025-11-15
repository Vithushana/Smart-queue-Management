import { useEffect, useState } from "react";
import { api } from "../api/client";

export function AdminDashboardPage({ token }) {
  const [tokens, setTokens] = useState([]);

  const load = () => {
    fetch("http://localhost:5000/api/tokens/today", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((r) => r.json())
      .then(setTokens);
  };

  useEffect(() => {
    if (token) load();
  }, [token]);

  const updateStatus = async (id, status) => {
    await api.patch(`/tokens/${id}/status`, { status }, token);
    load();
  };

  return (
    <div style={{ padding: "16px" }}>
      <h1 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "12px" }}>
        Today&apos;s Tokens
      </h1>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead>
          <tr style={{ background: "#e5e7eb" }}>
            <th style={{ border: "1px solid #d1d5db", padding: "6px" }}>Token</th>
            <th style={{ border: "1px solid #d1d5db", padding: "6px" }}>Service</th>
            <th style={{ border: "1px solid #d1d5db", padding: "6px" }}>Status</th>
            <th style={{ border: "1px solid #d1d5db", padding: "6px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((t) => (
            <tr key={t._id}>
              <td style={{ border: "1px solid #e5e7eb", padding: "6px" }}>
                {t.tokenNumber}
              </td>
              <td style={{ border: "1px solid #e5e7eb", padding: "6px" }}>
                {t.service?.name}
              </td>
              <td style={{ border: "1px solid #e5e7eb", padding: "6px" }}>
                {t.status}
              </td>
              <td style={{ border: "1px solid #e5e7eb", padding: "6px" }}>
                <button
                  onClick={() => updateStatus(t._id, "CALLED")}
                  style={{
                    padding: "4px 6px",
                    marginRight: "4px",
                    fontSize: "11px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#2563eb",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Call
                </button>
                <button
                  onClick={() => updateStatus(t._id, "COMPLETED")}
                  style={{
                    padding: "4px 6px",
                    marginRight: "4px",
                    fontSize: "11px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#16a34a",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Done
                </button>
                <button
                  onClick={() => updateStatus(t._id, "SKIPPED")}
                  style={{
                    padding: "4px 6px",
                    fontSize: "11px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#f97316",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Skip
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
