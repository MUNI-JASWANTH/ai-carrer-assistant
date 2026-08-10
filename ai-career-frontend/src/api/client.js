import axios from "axios";
import keycloak from "../keycloak";

/*
 * In development:
 *
 *   VITE_API_BASE_URL=""
 *
 * means requests use the Vite proxy:
 *
 *   http://localhost:3000/api/...
 *
 * The Vite proxy forwards them to the API Gateway.
 *
 * In production:
 *
 *   VITE_API_BASE_URL=http://localhost:8080
 * or the deployed Gateway URL.
 */
const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV ? "" : "http://localhost:8080");

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

/*
 * Extract the actual data from the standard API response.
 */
const unwrap = (response) => {
  return response.data?.data ?? response.data;
};

/*
 * ============================================================
 * REQUEST INTERCEPTOR
 * ============================================================
 *
 * Every authenticated request gets:
 *
 * Authorization: Bearer <Keycloak access token>
 */
apiClient.interceptors.request.use(
    async (config) => {
      /*
       * Only bypass authentication when explicitly disabled.
       *
       * For your current application this MUST be false.
       */
      if (
          import.meta.env.VITE_AUTH_DISABLED === "true"
      ) {
        return config;
      }

      /*
       * Make sure Keycloak has authenticated the user.
       */
      if (!keycloak.authenticated) {
        console.warn(
            "API request attempted without Keycloak authentication."
        );

        try {
          await keycloak.login({
            redirectUri: window.location.href,
          });
        } catch (error) {
          console.error(
              "Unable to redirect to Keycloak:",
              error
          );
        }

        return Promise.reject(
            new Error("User is not authenticated")
        );
      }

      try {
        /*
         * Refresh token if it expires within 30 seconds.
         */
        await keycloak.updateToken(30);

        /*
         * Axios headers object may not exist.
         */
        config.headers = config.headers || {};

        /*
         * Attach the Keycloak JWT.
         */
        config.headers.Authorization =
            `Bearer ${keycloak.token}`;

        /*
         * Helpful development logging.
         *
         * We NEVER print the actual token.
         */
        console.log(
            "Authorization header attached:",
            Boolean(keycloak.token)
        );

        return config;
      } catch (error) {
        console.error(
            "Keycloak token refresh failed:",
            error
        );

        try {
          await keycloak.login({
            redirectUri: window.location.href,
          });
        } catch (loginError) {
          console.error(
              "Keycloak re-login failed:",
              loginError
          );
        }

        return Promise.reject(error);
      }
    },
    (error) => {
      return Promise.reject(error);
    }
);

/*
 * ============================================================
 * RESPONSE INTERCEPTOR
 * ============================================================
 */
apiClient.interceptors.response.use(
    (response) => {
      return response;
    },

    async (error) => {
      if (
          error.response?.status === 401 &&
          import.meta.env.VITE_AUTH_DISABLED !== "true"
      ) {
        console.warn(
            "API returned 401 Unauthorized."
        );

        /*
         * Keycloak may have an expired/invalid session.
         */
        try {
          await keycloak.updateToken(-1);

          console.log(
              "Keycloak token refreshed after 401."
          );

          /*
           * Don't automatically retry here.
           * Redirecting/login is safer and avoids loops.
           */
          await keycloak.login({
            redirectUri: window.location.href,
          });
        } catch (refreshError) {
          console.error(
              "Unable to recover from 401:",
              refreshError
          );
        }
      }

      return Promise.reject(error);
    }
);

/* ============================================================
 * Resume APIs
 * ============================================================ */

export const resumeApi = {
  upload(file) {
    const formData = new FormData();

    formData.append("file", file);

    return apiClient
        .post(
            "/api/v1/resumes/uploads",
            formData,
            {
              /*
               * IMPORTANT:
               * Do not manually set the multipart boundary.
               * Axios/browser will generate it.
               */
              headers: {
                "Content-Type": "multipart/form-data",
              },
              timeout: 60000,
            }
        )
        .then(unwrap);
  },

  getMyResumes() {
    return apiClient
        .get("/api/v1/resumes/my/all")
        .then(unwrap);
  },

  getResume(id) {
    return apiClient
        .get(`/api/v1/resumes/${id}`)
        .then(unwrap);
  },

  downloadResume(id) {
    return apiClient.get(
        `/api/v1/resumes/${id}/download`,
        {
          responseType: "blob",
        }
    );
  },

  deleteResume(id) {
    return apiClient
        .delete(`/api/v1/resumes/${id}`)
        .then(unwrap);
  },
};

/* ============================================================
 * AI APIs
 * ============================================================ */

export const aiApi = {
  analyzeResume(resumeId) {
    return apiClient
        .post(`/api/v1/ai/analyze/${resumeId}`)
        .then(unwrap);
  },

  generateCoverLetter(payload) {
    return apiClient
        .post("/api/v1/ai/cover-letter", payload)
        .then(unwrap);
  },

  matchJob(payload) {
    return apiClient
        .post("/api/v1/ai/match", payload)
        .then(unwrap);
  },

  learningRoadmap(payload) {
    return apiClient
        .post("/api/v1/ai/roadmap", payload)
        .then(unwrap);
  },

  interviewQuestions(payload) {
    return apiClient
        .post("/api/v1/ai/interview", payload)
        .then(unwrap);
  },

  health() {
    return apiClient
        .get("/api/v1/ai/health")
        .then(unwrap);
  },
};

/* ============================================================
 * Dashboard APIs
 * ============================================================ */

export const dashboardApi = {
  async getStats() {
    const resumes =
        await resumeApi
            .getMyResumes()
            .catch(() => []);

    const count = Array.isArray(resumes)
        ? resumes.length
        : 0;

    return {
      chats: 0,
      resumeScans: count,
      jobMatches: 0,
      atsScore: null,
    };
  },
};

/* ============================================================
 * Chat APIs
 * ============================================================ */

const CHAT_STORAGE_KEY =
    "ai-career-chat-conversations";

function loadConversations() {
  try {
    return JSON.parse(
        localStorage.getItem(
            CHAT_STORAGE_KEY
        ) || "[]"
    );
  } catch {
    return [];
  }
}

function saveConversations(
    conversations
) {
  localStorage.setItem(
      CHAT_STORAGE_KEY,
      JSON.stringify(conversations)
  );
}

function generateId() {
  return (
      crypto.randomUUID?.() ||
      String(Date.now())
  );
}

const DEMO_RESPONSES = [
  "Focus on quantifying impact in your resume — e.g. 'Reduced API latency by 40% using Redis caching'.",
  "For Java backend interviews, be ready to explain Spring Boot auto-configuration, dependency injection, and REST design.",
  "Microservices trade monolithic simplicity for independent deployability — mention service discovery and API gateways.",
  "As a fresher in Bengaluru, Java backend roles typically range ₹4–8 LPA depending on company tier and skills.",
  "Explain OAuth2 as: Resource Owner → Authorization Server (Keycloak) → Client App → Resource Server (your API).",
];

export const chatApi = {
  getConversations() {
    return Promise.resolve(
        loadConversations()
    );
  },

  getHistory(conversationId) {
    const conversations =
        loadConversations();

    const conv = conversations.find(
        (c) => c.id === conversationId
    );

    return Promise.resolve({
      messages:
          conv?.messages || [],
    });
  },

  async sendMessage({
                      message,
                      conversationId,
                    }) {
    let conversations =
        loadConversations();

    let conv =
        conversations.find(
            (c) => c.id === conversationId
        ) || {
          id: generateId(),
          title: message.slice(0, 48),
          firstMessage: message,
          messages: [],
          updatedAt:
              new Date().toISOString(),
        };

    if (
        !conversations.find(
            (c) => c.id === conv.id
        )
    ) {
      conversations = [
        conv,
        ...conversations,
      ];
    }

    conv.messages.push({
      id: generateId(),
      role: "user",
      content: message,
      timestamp:
          new Date().toISOString(),
    });

    let aiContent =
        DEMO_RESPONSES[
            Math.floor(
                Math.random() *
                DEMO_RESPONSES.length
            )
            ];

    try {
      const health =
          await aiApi.health();

      if (health) {
        aiContent =
            `Thanks for your question about "${message.slice(
                0,
                60
            )}${message.length > 60 ? "…" : ""}". ` +
            `${DEMO_RESPONSES[0]} ` +
            `Connect a dedicated /api/v1/chat endpoint in the backend for full RAG-powered responses.`;
      }
    } catch {
      aiContent =
          `I'm running in offline demo mode. ${
              DEMO_RESPONSES[
                  Math.floor(
                      Math.random() *
                      DEMO_RESPONSES.length
                  )
                  ]
          } Start the backend on port 8080 for live AI features.`;
    }

    conv.messages.push({
      id: generateId(),
      role: "assistant",
      content: aiContent,
      sources: [],
      timestamp:
          new Date().toISOString(),
    });

    conv.updatedAt =
        new Date().toISOString();

    saveConversations(
        conversations
    );

    return {
      conversationId: conv.id,
      message: aiContent,
      content: aiContent,
      sources: [],
    };
  },

  deleteConversation(
      conversationId
  ) {
    const conversations =
        loadConversations().filter(
            (c) =>
                c.id !== conversationId
        );

    saveConversations(
        conversations
    );

    return Promise.resolve();
  },
};

/* ============================================================
 * Profile APIs
 * ============================================================ */

const PROFILE_STORAGE_KEY = "ai-career-profile";

export const profileApi = {
  get() {
    try {
      const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (stored) return Promise.resolve(JSON.parse(stored));
    } catch {
      /* ignore */
    }
    return Promise.reject(new Error("Profile not found"));
  },

  update(payload) {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(payload));
    return Promise.resolve(payload);
  },
};

/* ============================================================
 * Jobs APIs
 * ============================================================ */

export const jobsApi = {
  getRecommendations(params) {
    return apiClient
        .get(
            "/api/v1/jobs/recommendations",
            { params }
        )
        .then(unwrap);
  },
};

export default apiClient;