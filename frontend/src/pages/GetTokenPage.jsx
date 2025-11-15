import { useEffect, useState } from "react";
import { api } from "../api/client";

export function GetTokenPage() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    serviceId: "",
    customerName: "",
    phone: "",
  });
  const [createdToken, setCreatedToken] = useState(null);

  useEffect(() => {
    api.get("/services").then(setServices);
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = await api.post("/tokens", form);
    setCreatedToken(token);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#e5e7eb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h1
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "16px",
            textAlign: "center",
          }}
        >
          Get Your Token
        </h1>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
          <div>
            <label style={{ fontSize: "13px", marginBottom: "4px", display: "block" }}>
              Service
            </label>
            <select
              name="serviceId"
              value={form.serviceId}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "6px",
                border: "1px solid #d1d5db",
              }}
            >
              <option value="">Select service</option>
              {services.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: "13px", marginBottom: "4px", display: "block" }}>
              Name (optional)
            </label>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              placeholder="Your name"
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "6px",
                border: "1px solid #d1d5db",
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "13px", marginBottom: "4px", display: "block" }}>
              Phone (optional)
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="07XXXXXXXX"
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "6px",
                border: "1px solid #d1d5db",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "8px",
              width: "100%",
              padding: "8px 10px",
              borderRadius: "6px",
              border: "none",
              background: "#2563eb",
              color: "white",
              fontWeight: "500",
              cursor: "pointer",
            }}
          >
            Get Token
          </button>
        </form>

        {createdToken && (
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <p style={{ fontSize: "13px", color: "#6b7280" }}>Your token number</p>
            <p style={{ fontSize: "36px", fontWeight: "800", marginTop: "4px" }}>
              {createdToken.tokenNumber}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
