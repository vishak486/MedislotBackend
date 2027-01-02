const API_URL = import.meta.env.VITE_API_URL;
const STORAGE_KEY = "medislot_auth";

// Read the saved login from the browser
const getSaved = () => {
  const text = localStorage.getItem(STORAGE_KEY);
  return text ? JSON.parse(text) : null;
};

// Ask the backend for a new token. Returns true if it worked.
const getNewToken = async (): Promise<boolean> => {
  const saved = getSaved();
  if (!saved) return false;

  try {
    const response = await fetch(API_URL + "/api/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: saved.refreshToken }),
    });
    if (!response.ok) return false;

    const data = await response.json();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        user: saved.user,
        token: data.token,
        refreshToken: data.refreshToken,
      })
    );
    return true;
  } catch {
    return false;
  }
};

// If many requests fail at the same time, refresh only once
let refreshing: Promise<boolean> | null = null;

const refreshOnce = () => {
  if (!refreshing) {
    refreshing = getNewToken().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
};

// Send one request with the token
const send = (method: string, path: string, body?: object) => {
  const saved = getSaved();

  return fetch(API_URL + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + (saved?.token ?? ""),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
};

// The function the slices will use
export const apiRequest = async (
  method: string,
  path: string,
  body?: object
): Promise<unknown> => {
  let response: Response;

  try {
    response = await send(method, path, body);

    // Token expired: get a new one and try again
    if (response.status === 401) {
      const ok = await refreshOnce();
      if (!ok) {
        localStorage.removeItem(STORAGE_KEY);
        window.location.href = "/login";
        throw new Error("Session expired. Please log in again.");
      }
      response = await send(method, path, body);
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Session")) throw error;
    throw new Error("Cannot reach the server. Please try again.", { cause: error });
  }

  // Some requests return nothing (for example PATCH or DELETE)
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (data?.message) throw new Error(data.message);
    if (data?.errors) throw new Error(Object.values<string[]>(data.errors)[0][0]);
    if (response.status === 403) throw new Error("You are not allowed to do this.");
    if (response.status === 409) throw new Error("This was already taken. Please try another.");
    throw new Error("Something went wrong. Please try again.");
  }

  return data;
};