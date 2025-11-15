import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { GetTokenPage } from "./pages/GetTokenPage";
import { DisplayScreen } from "./pages/DisplayScreen";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { useState } from "react";
import { api } from "./api/client";

function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", form);
    if (res.token) {
      onLogin(res.token);
    } else {
      setError(res.message || "Login failed");
    }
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
          maxWidth: "360px",
        }}
      >
        <h1
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            marginBottom: "16px",
            textAlign: "center",
          }}
        >
          Admin Login
        </h1>
        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "10px" }}
        >
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
          />
          {error && (
            <p style={{ color: "#ef4444", fontSize: "13px" }}>{error}</p>
          )}
          <button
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
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [adminToken, setAdminToken] = useState(null);

  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "10px 16px",
          background: "#0f172a",
          color: "white",
          display: "flex",
          gap: "16px",
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Get Token
        </Link>
        <Link to="/display" style={{ color: "white", textDecoration: "none" }}>
          Display
        </Link>
        <Link to="/admin" style={{ color: "white", textDecoration: "none" }}>
          Admin
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<GetTokenPage />} />
        <Route path="/display" element={<DisplayScreen />} />
        <Route
          path="/admin"
          element={
            adminToken ? (
              <AdminDashboardPage token={adminToken} />
            ) : (
              <AdminLogin onLogin={setAdminToken} />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
