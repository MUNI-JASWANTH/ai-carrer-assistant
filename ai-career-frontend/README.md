# AI Career Assistant — Frontend

A production-ready React frontend for the AI Career Assistant Platform backend (Spring Boot + Spring AI + RAG + Keycloak).

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Auth | Keycloak-js (OAuth 2.0 + PKCE) |
| HTTP | Axios (auto Bearer token injection) |
| Routing | React Router v6 |
| Markdown | react-markdown (for AI responses) |
| Dropzone | react-dropzone (resume upload) |
| Toasts | react-hot-toast |

## Pages

| Route | Description |
|---|---|
| `/login` | Keycloak SSO redirect |
| `/dashboard` | Stats, quick actions, career tips |
| `/chat` | AI Career Chat (RAG-powered) |
| `/chat/:id` | Specific conversation |
| `/resume` | Resume PDF upload + AI analysis |
| `/jobs` | Personalized job recommendations |
| `/profile` | Edit career profile |

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and fill values
cp .env.example .env

# 3. Start dev server (proxies /api → localhost:8080)
npm run dev
```

**Your .env should look like:**
```
VITE_API_BASE_URL=http://localhost:8080
VITE_KEYCLOAK_URL=http://localhost:8180
VITE_KEYCLOAK_REALM=ai-career-realm
VITE_KEYCLOAK_CLIENT_ID=ai-career-frontend
```

## Keycloak Setup

1. Start Keycloak on port 8180
2. Create realm: `ai-career-realm`
3. Create a **Public** client: `ai-career-frontend`
4. Set Valid Redirect URIs:
   - `http://localhost:3000/*` (dev)
   - `https://ai-career-frontend.onrender.com/*` (prod)
5. Set Web Origins:
   - `http://localhost:3000`
   - `https://ai-career-frontend.onrender.com`

## Backend API Contract

The frontend expects these endpoints from your Spring Boot backend:

```
POST /api/v1/chat/message          → { message, conversationId?, sources[] }
GET  /api/v1/chat/history/:id      → { messages[] }
GET  /api/v1/chat/conversations    → [{ id, title }]
DELETE /api/v1/chat/conversations/:id

POST /api/v1/resume/analyze        → { overallScore, sectionScores{}, strengths[], improvements[], missingKeywords[] }
GET  /api/v1/resume/results        → [...]

GET  /api/v1/jobs/recommendations  → { jobs: [{ id, title, company, location, matchScore, skills[], salary }] }

GET  /api/v1/profile               → { skills[], targetRole, linkedinUrl, githubUrl }
PUT  /api/v1/profile

GET  /api/v1/dashboard/stats       → { chats, resumeScans, jobMatches, atsScore }
GET  /actuator/health              → (for Render health check)
```

All endpoints are secured — the frontend auto-injects `Authorization: Bearer <keycloak_token>`.

## Deploy on Render

### Frontend (Static Site)

1. Push code to GitHub
2. Go to Render → **New → Static Site**
3. Connect repo, set:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add env vars (Keycloak URLs, backend URL)
5. Deploy

### Backend (Web Service)

1. Render → **New → Web Service** → connect Spring Boot repo
2. Set:
   - **Build:** `./mvnw clean package -DskipTests`
   - **Start:** `java -jar target/*.jar`
3. Add env vars (DB, Keycloak issuer URI, OpenAI key, ALLOWED_ORIGINS)

### Using render.yaml (Blueprint)

Put `render.yaml` in the root of your monorepo and use **Render Blueprints** to deploy both services in one click.

## CORS (Spring Boot side)

Add this to your Spring Boot config:

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of(System.getenv().getOrDefault("ALLOWED_ORIGINS", "http://localhost:3000")));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return source;
}
```

## Project Structure

```
src/
├── api/
│   └── client.js          # Axios + all API methods
├── components/
│   ├── Layout.jsx          # Sidebar + outlet
│   └── LoadingScreen.jsx
├── context/
│   └── AuthContext.jsx     # Keycloak auth state
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── CareerChat.jsx      # Main AI chat
│   ├── ResumeAnalyzer.jsx  # PDF upload + results
│   ├── JobRecommendations.jsx
│   └── Profile.jsx
├── keycloak.js             # Keycloak instance
├── App.jsx                 # Routes
└── main.jsx                # Entry point
```
