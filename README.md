# Node Auth0 BFF Gateway Starter

This project is a monorepo starter for building a modern web app with:

- a React frontend
- an Express-based Backend-for-Frontend (BFF)
- Auth0 authentication
- Redis-backed shared sessions
- MongoDB-backed role and group lookup
- a lightweight API gateway layer that can later route to real internal services

It is designed as a practical stepping stone from a simple full-stack app to a more production-oriented architecture.

## What This Project Is

At a high level, this project shows how to keep authentication and session management on the server instead of exposing tokens directly to the browser.

The frontend does not manage Auth0 tokens itself. Instead:

1. the browser talks to the BFF
2. the BFF handles Auth0 login, callback, session, and logout
3. the BFF stores sessions in Redis
4. user roles and groups are loaded from MongoDB
5. the BFF exposes gateway-style endpoints that can later point to real microservices

## Main Attractions

- Server-side Auth0 session flow
  - The app uses `express-openid-connect` so login happens through the backend and the browser gets an HTTP-only session cookie.

- Redis-backed shared sessions
  - Sessions are not tied to one app instance, which is the right direction for horizontal scaling.

- MongoDB role and group enrichment
  - After authentication, the backend looks up roles and groups using `sub` and `email`.

- BFF layer for frontend-safe access
  - The frontend calls a BFF bootstrap endpoint instead of raw auth/session endpoints.

- API gateway foundation
  - The gateway layer forwards service calls by service name, which gives you a clean seam for future internal service extraction.

- Monorepo structure
  - Shared types live in `packages/shared`, so frontend and backend stay aligned.

- Microservice-ready direction
  - Internal services currently live inside the API app, but the routing model is already shaped so they can move out later.

## Current Architecture

```text
React Web App
    |
    v
BFF / Gateway (Express)
    |- Auth0 login/callback/logout/session
    |- Redis shared session store
    |- MongoDB role/group lookup
    |- /v1/gateway/:service/*
    |
    v
Internal service routes
    |- profile
    |- authz
```

## Project Structure

```text
apps/
  api/    Express BFF, Auth0 integration, Redis sessions, gateway, internal services
  web/    React + Vite frontend

packages/
  shared/ Shared TypeScript types used by both apps
```

## Important Backend Routes

- `/v1/auth/login`
  - Starts the Auth0 login flow

- `/v1/auth/logout`
  - Logs the user out

- `/v1/auth/session`
  - Returns session state

- `/v1/bff/bootstrap`
  - Frontend-friendly bootstrap endpoint with auth state and gateway links

- `/v1/gateway/profile/*`
  - Gateway entry for profile-related service calls

- `/v1/gateway/authz/*`
  - Gateway entry for authorization-related service calls

- `/internal/services/profile`
  - Current internal profile service

- `/internal/services/authz`
  - Current internal authz service

## Tech Stack

- Frontend: React, Vite, TypeScript
- Backend: Express, TypeScript
- Identity: Auth0
- Session store: Redis
- Data store: MongoDB
- Shared contracts: workspace package with shared types

## Environment Variables

The main variables are:

- `APP_ORIGIN`
- `API_ORIGIN`
- `VITE_API_BASE_URL`
- `AUTH0_ISSUER_BASE_URL`
- `AUTH0_CLIENT_ID`
- `AUTH0_CLIENT_SECRET`
- `AUTH0_SESSION_SECRET`
- `AUTH0_CALLBACK_PATH`
- `AUTH0_LOGOUT_PATH`
- `AUTH0_LOGIN_PATH`
- `AUTH0_DEFAULT_RETURN_TO`
- `AUTH0_ALLOWED_RETURN_TO_URLS`
- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `USER_GROUPS_COLLECTION`
- `REDIS_URL`
- `PROFILE_SERVICE_URL`
- `AUTHZ_SERVICE_URL`

Use [`.env.example`](/Users/devendrakumar/Node_examples/Node_with_Auth0_new/.env.example) as the starting point.

## Local Development

Install dependencies:

```bash
npm install
```

Run the frontend:

```bash
npm run dev:web
```

Run the API:

```bash
npm run dev:api
```

Build the frontend:

```bash
npm run build:web
```

Build the API:

```bash
npm run build:api
```

## Why This Project Is Interesting

This project is more than a basic Auth0 demo.

It shows how to move from:

- a simple frontend + backend setup

toward:

- a BFF architecture
- shared session storage
- internal service boundaries
- gateway-based routing
- future microservice extraction

without having to jump straight into a full microservices system on day one.

## What Is Production-Ready vs What Is Foundation

Already moving in the right direction:

- Auth0 handled on the server
- shared sessions with Redis
- BFF entry point for the browser
- gateway seam for internal service routing
- shared contracts between frontend and backend

Still foundational and likely to be improved next:

- centralized error handling
- request tracing and correlation IDs
- rate limiting
- CSRF protection strategy
- service-to-service authentication
- deployment setup with reverse proxy / load balancer
- extracting internal service routes into real deployable services

## Future Direction

This codebase is well positioned to grow into:

- a proper production BFF
- a gateway in front of multiple internal services
- a horizontally scalable deployment with Redis
- event-driven extensions using Kafka later

Kafka is not required for the current login/session flow, but it would be a good fit later for:

- audit events
- async notifications
- workflow triggers
- domain events between services

## Summary

This project is a full-stack authentication starter with real architectural intent:

- clean React frontend
- server-managed Auth0 login flow
- Redis session sharing
- MongoDB authorization enrichment
- BFF bootstrap endpoint
- API gateway foundation
- future microservice path

It is a strong base if you want to learn or build toward production-grade full-stack architecture without overcomplicating the first version.
