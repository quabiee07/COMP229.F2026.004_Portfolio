import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./authContextValue";
import {
  clearAuth,
  getStoredUser,
  getToken,
  saveAuth,
} from "../constants/authStorage";

/**
 * Keeps the signed-in session (token + user) available to the whole app.
 * The token itself is persisted in localStorage so refreshes stay signed in.
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getToken());
  const [user, setUser] = useState(() => getStoredUser());

  const signIn = useCallback((nextToken, nextUser) => {
    saveAuth(nextToken, nextUser);
    setToken(nextToken || "");
    setUser(nextUser || null);
  }, []);

  const signOut = useCallback(() => {
    clearAuth();
    setToken("");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      signIn,
      signOut,
    }),
    [token, user, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
