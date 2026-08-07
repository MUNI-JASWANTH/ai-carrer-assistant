#  AI Career Assistant Platform

> AI-powered Career Development Platform built using **Spring Boot Microservices, Spring AI, Google Gemini, OAuth2, Docker, and Keycloak**.

---

##  Overview

AI Career Assistant Platform helps job seekers improve their resumes using Generative AI.

The platform provides:

- AI Resume Analysis
- ATS Score Prediction
- Job Match Analysis
- Cover Letter Generation
- Interview Question Generation
- Personalized Learning Roadmap

The backend follows a **Microservices Architecture** using Spring Cloud and is secured with **OAuth2 + Keycloak**.

---

#  Architecture

```
                     Client
                        │
                        ▼
                API Gateway
                        │
         ┌──────────────┴──────────────┐
         ▼                             ▼
 Resume Service                 AI Service
         │                             │
         ▼                             ▼
      MySQL                      Gemini AI
         │
         ▼
   Resume Storage

          ▲
          │
     Eureka Server

          ▲
          │
       Keycloak
```

---

#  Features

## Resume Service

- Resume Upload
- PDF Parsing
- Resume Storage
- Resume Management
- Secure Download
- Delete Resume

---

## AI Service

- Resume Analysis
- ATS Feedback
- Skill Gap Detection
- Job Match
- Cover Letter Generation
- Interview Questions
- Personalized Learning Roadmap

---

## Security

- OAuth2 Resource Server
- JWT Authentication
- Keycloak Integration
- Role-Based Authorization

---

## Infrastructure

- Eureka Service Discovery
- API Gateway
- OpenFeign
- Docker
- Docker Compose

---

# 🛠 Tech Stack

### Backend

- Java 21
- Spring Boot 3
- Spring Security
- Spring AI
- Spring Cloud Gateway
- Spring Cloud OpenFeign
- Spring Cloud Netflix Eureka
- Spring Data JPA

### AI

- Google Gemini
- Spring AI

### Database

- MySQL

### Authentication

- OAuth2
- Keycloak

### DevOps

- Docker
- Docker Compose

### Documentation

- Swagger/OpenAPI

---

#  Microservices

| Service | Port |
|----------|------|
| API Gateway | 8080 |
| Resume Service | 8082 |
| AI Service | 8083 |
| Eureka | 8761 |
| Keycloak | 9090 |
| MySQL | 3306 |

---

#  System Flow

```
Client
   │
   ▼
API Gateway
   │
   ▼
Resume Service
   │
Extract Resume Text
   │
   ▼
AI Service
   │
Generate Prompt
   │
   ▼
Google Gemini
   │
AI Response
   │
   ▼
JSON Response
```

---

# 📚API Documentation

Swagger URLs

```
Resume Service

http://localhost:8082/swagger-ui.html

AI Service

http://localhost:8083/swagger-ui.html
```

---

#  Docker

Run the complete platform

```bash
docker compose up --build
```

Stop

```bash
docker compose down
```

---

#  Project Structure

```
ai-career-assistant-platform

├── api-gateway
├── discovery-server
├── resume-service
├── ai-service
├── docker-compose.yml
├── .env
└── README.md
```

---

#  Future Enhancements

- RAG using Vector Database
- AI Career Chat
- Resume Versioning
- Job Recommendation Engine
- Redis Chat Memory
- Kubernetes Deployment
- CI/CD using GitHub Actions
- Monitoring with Prometheus & Grafana
- Distributed Tracing with Zipkin

---

#  Author

**Muni Jaswanth**

Backend Developer | Java | Spring Boot | AI | Microservices

GitHub:
LinkedIn:

---

# ⭐ If you like this project

Please consider giving it a Star ⭐