import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import keycloak from "../keycloak";

const AuthContext = createContext(null);

const DEV_USER = {
  id: "dev-user",
  username: "devuser",
  email: "dev@localhost",
  firstName: "Dev",
  lastName: "User",
  roles: ["user"],
};

/*
 * Keycloak can only be initialized once.
 *
 * React StrictMode may execute effects twice in development,
 * so keep the initialization Promise outside the component.
 */
let keycloakInitPromise = null;

function buildUserFromToken() {
  return {
    id: keycloak.subject,
    username: keycloak.tokenParsed?.preferred_username,
    email: keycloak.tokenParsed?.email,
    firstName: keycloak.tokenParsed?.given_name,
    lastName: keycloak.tokenParsed?.family_name,
    roles: keycloak.tokenParsed?.realm_access?.roles || [],
  };
}

function initializeKeycloak() {
  if (keycloakInitPromise) {
    return keycloakInitPromise;
  }

  keycloakInitPromise = keycloak.init({
    /*
     * IMPORTANT:
     *
     * Use login-required instead of check-sso.
     *
     * This avoids the silent SSO iframe that Keycloak
     * blocks with its frame-ancestors CSP.
     */
    onLoad: "login-required",

    /*
     * Prevent Keycloak's login-status iframe.
     */
    checkLoginIframe: false,

    /*
     * Use PKCE for the public SPA client.
     */
    pkceMethod: "S256",
  });

  return keycloakInitPromise;
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    initialized: false,
    authenticated: false,
    user: null,
    token: null,
    error: null,
  });

  /*
   * ============================================================
   * KEYCLOAK INITIALIZATION
   * ============================================================
   */
  useEffect(() => {
    let mounted = true;

    const authDisabled =
        import.meta.env.VITE_AUTH_DISABLED === "true";

    /*
     * Optional development bypass.
     *
     * For the current application this should be FALSE.
     */
    if (authDisabled) {
      console.warn(
          "VITE_AUTH_DISABLED=true — Keycloak authentication is disabled."
      );

      if (mounted) {
        setAuth({
          initialized: true,
          authenticated: true,
          user: DEV_USER,
          token: null,
          error: null,
        });
      }

      return () => {
        mounted = false;
      };
    }

    initializeKeycloak()
        .then((authenticated) => {
          if (!mounted) {
            return;
          }

          if (authenticated) {
            console.log(
                "Keycloak authentication successful."
            );

            console.log(
                "Keycloak token available:",
                Boolean(keycloak.token)
            );

            setAuth({
              initialized: true,
              authenticated: true,
              user: buildUserFromToken(),
              token: keycloak.token,
              error: null,
            });
          } else {
            /*
             * This should normally not happen with
             * onLoad: login-required.
             */
            setAuth({
              initialized: true,
              authenticated: false,
              user: null,
              token: null,
              error: "Keycloak authentication failed.",
            });
          }
        })
        .catch((error) => {
          console.error(
              "Keycloak initialization failed:",
              error
          );

          if (!mounted) {
            return;
          }

          setAuth({
            initialized: true,
            authenticated: false,
            user: null,
            token: null,
            error:
                error?.message ||
                "Could not connect to Keycloak. Make sure Keycloak is running on port 9090.",
          });
        });

    return () => {
      mounted = false;
    };
  }, []);

  /*
   * ============================================================
   * TOKEN REFRESH
   * ============================================================
   */
  useEffect(() => {
    if (
        !auth.authenticated ||
        import.meta.env.VITE_AUTH_DISABLED === "true"
    ) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const refreshed =
            await keycloak.updateToken(30);

        if (refreshed) {
          console.log(
              "Keycloak token refreshed."
          );
        }

        setAuth((previous) => ({
          ...previous,
          token: keycloak.token,
          user: buildUserFromToken(),
        }));
      } catch (error) {
        console.error(
            "Keycloak token refresh failed:",
            error
        );

        setAuth((previous) => ({
          ...previous,
          authenticated: false,
          token: null,
        }));

        /*
         * Force authentication again.
         */
        try {
          await keycloak.login({
            redirectUri: window.location.origin,
          });
        } catch (loginError) {
          console.error(
              "Keycloak re-login failed:",
              loginError
          );
        }
      }
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [auth.authenticated]);

  /*
   * ============================================================
   * LOGIN
   * ============================================================
   */
  const login = async () => {
    try {
      await keycloak.login({
        redirectUri: window.location.origin,
      });
    } catch (error) {
      console.error(
          "Keycloak login failed:",
          error
      );
    }
  };

  /*
   * ============================================================
   * LOGOUT
   * ============================================================
   */
  const logout = async () => {
    if (
        import.meta.env.VITE_AUTH_DISABLED === "true"
    ) {
      setAuth({
        initialized: true,
        authenticated: false,
        user: null,
        token: null,
        error: null,
      });

      return;
    }

    try {
      await keycloak.logout({
        redirectUri: window.location.origin,
      });
    } catch (error) {
      console.error(
          "Keycloak logout failed:",
          error
      );
    }
  };

  /*
   * ============================================================
   * GET TOKEN
   * ============================================================
   */
  const getToken = () => {
    return keycloak.token;
  };

  return (
      <AuthContext.Provider
          value={{
            ...auth,
            login,
            logout,
            getToken,
          }}
      >
        {children}
      </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
        "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};