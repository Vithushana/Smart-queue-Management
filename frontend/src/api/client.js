const API_BASE = "http://localhost:5000/api";

export const api = {
  async get(path) {
    const res = await fetch(API_BASE + path);
    return res.json();
  },
  async post(path, body, token) {
    const res = await fetch(API_BASE + path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify(body),
    });
    return res.json();
  },
  async patch(path, body, token) {
    const res = await fetch(API_BASE + path, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify(body),
    });
    return res.json();
  },
};
