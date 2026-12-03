/** Local storage keys that keep the session alive between visits. */
export const TOKEN_KEY = "portfolioAuthToken";
export const USER_KEY = "portfolioAuthUser";

/** Read the stored bearer token, or an empty string when signed out. */
export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

/** Read the stored user profile. */
export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Persist the token and user after a successful sign in or sign up. */
export function saveAuth(token, user) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Could not save the session:", error);
  }
}

/** Clear the session on sign out. */
export function clearAuth() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error("Could not clear the session:", error);
  }
}
