const DEPLOYED_API = "https://planora-8.onrender.com/api";
const configuredApi = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");
const browserHost = typeof window !== "undefined" ? window.location.hostname : "";
const isLocalBrowser = browserHost === "localhost" || browserHost === "127.0.0.1";
const isLocalApi = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(`${configuredApi}/`);
const useLocalApi = import.meta.env.VITE_USE_LOCAL_API === "true";
const API = configuredApi && (!isLocalApi || (isLocalBrowser && useLocalApi)) ? configuredApi : DEPLOYED_API;
const TOKEN_KEY = "planora_auth_token";

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function parseResponse(res) {
  const contentType = res.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return res.json();
  }

  const text = await res.text();
  const preview = text.replace(/\s+/g, " ").slice(0, 120);
  throw new Error(
    `Backend returned ${res.status} ${res.statusText || "error"} instead of JSON. ${preview}`
  );
}

function authHeaders() {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function getErrorMessage(payload, fallback = "Request failed") {
  const validationErrors = payload?.errors ? Object.values(payload.errors).flat() : [];
  return validationErrors[0] || payload?.message || fallback;
}

async function post(path, data, { auth = false } = {}) {
  const res = await request(`${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(auth ? authHeaders() : {}) },
    body: JSON.stringify(data),
  });

  const payload = await parseResponse(res);
  if (!res.ok) {
    throw new Error(getErrorMessage(payload));
  }

  return payload;
}

async function get(path, { auth = false } = {}) {
  const res = await request(`${path}`, {
    headers: auth ? authHeaders() : {},
  });
  const payload = await parseResponse(res);

  if (!res.ok) {
    throw new Error(getErrorMessage(payload));
  }

  return payload;
}


async function request(path, options) {
  try {
    return await fetch(`${API}${path}`, options);
  } catch (error) {
    if (API !== DEPLOYED_API && error instanceof TypeError) {
      try {
        return await fetch(`${DEPLOYED_API}${path}`, options);
      } catch {
        throw new Error("Unable to reach the Planora server. Start Laravel locally or check the deployed API.");
      }
    }

    throw new Error("Unable to reach the Planora server. Check your internet connection and API URL.");
  }
}


export async function registerUser(data) {
  const payload = await post("/auth/register", data);
  setAuthToken(payload.token);
  return payload;
}

export async function loginUser(data) {
  const payload = await post("/auth/login", data);
  setAuthToken(payload.token);
  return payload;
}

export async function getCurrentUser() {
  return get("/auth/me", { auth: true });
}

export async function logoutUser() {
  try {
    await post("/auth/logout", {}, { auth: true });
  } finally {
    setAuthToken(null);
  }
}

export async function simulate(data) {
  return post("/simulate", data);
}

export async function getSimulationOptions() {
  return get("/simulation-options");
}

export async function prepareSimulationInput(data) {
  return post("/simulation-input", data);
}

export async function getScenarios(data) {
  return post("/scenarios", data);
}

export async function getAI(data) {
  return post("/ai-analysis", data);
}

export async function compareLocations(data) {
  return post("/location-comparison", data);
}

export async function getHomeContent() {
  return get("/home-content");
}

export async function getPricingPlans() {
  return get("/pricing-plans");
}
