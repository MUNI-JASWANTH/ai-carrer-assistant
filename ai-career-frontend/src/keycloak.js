import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url:
      import.meta.env.VITE_KEYCLOAK_URL ||
      "http://localhost:9090",

  realm:
      import.meta.env.VITE_KEYCLOAK_REALM ||
      "career-assistant",

  clientId:
      import.meta.env.VITE_KEYCLOAK_CLIENT_ID ||
      "career-assistant-frontend",
});

export default keycloak;