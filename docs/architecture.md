# Architecture Overview

## Authentication Flow

1. User submits credentials → Passport.js strategy validates
2. On success: session established (web) or JWT issued (API)
3. `req.user` populated on every subsequent request
4. Auth guard middleware (`ensureAuthenticated`) protects routes

## Authorization Flow

1. After authentication, `defineAbilityFor(user)` creates a CASL Ability
2. Ability is attached to `req.ability` via middleware
3. Route handlers / services check `ability.can(action, subject)` before proceeding
4. `ForbiddenError.from(ability).throwUnlessCan(action, subject)` for strict enforcement

## Access Control Layers

| Layer | Tool | Responsibility |
|-------|------|---------------|
| Authentication | Passport.js | Verify identity (who are you?) |
| Authorization | CASL | Enforce permissions (what can you do?) |
| Audit | Custom middleware | Log every access decision |

## Roles

| Role | Description |
|------|------------|
| `public` | Unauthenticated users; can only see public records |
| `researcher` | Authenticated scholars; can view public + restricted records |
| `archivist` | Staff who manage records; can CRUD most records |
| `admin` | Full system access including user management |
