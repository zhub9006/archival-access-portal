# Archival Access Portal

A secure digital access portal for restricted archival collections, built with **Node.js / Express**, **Passport.js** for authentication, and **CASL** for fine-grained, role-based authorization.

---

## Purpose

This portal enables archives, museums, and cultural institutions to provide controlled digital access to sensitive or restricted archival records. Every user interaction — viewing, searching, requesting, or downloading — is governed by role-based and attribute-based access policies so that only authorized individuals can reach protected materials.

## Key Features

- **Role-Based & Attribute-Based Access Control** — powered by [CASL](https://casl.js.org/), supporting per-collection, per-record, and per-field permission rules.
- **Flexible Authentication** — powered by [Passport.js](http://www.passportjs.org/), with pluggable strategies (local credentials, institutional SAML/OIDC, OAuth2, etc.).
- **Archival Record Management** — browse, search, and request access to digitized archival collections.
- **Audit Logging** — every access decision and record view is logged for compliance.
- **Session & Token Support** — session-based flows for web UI, stateless JWT flows for API consumers.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js (≥ 18 LTS) |
| Framework | Express.js |
| Authentication | Passport.js (Local, SAML, OAuth2 strategies) |
| Authorization | @casl/ability (CASL) |
| Database | PostgreSQL (via Prisma or Sequelize) |
| Frontend | React + @casl/react |
| Testing | Jest + Supertest |

## Project Structure

```
archival-access-portal/
├── config/            # Environment configs, Passport strategies, CASL ability definitions
├── docs/              # Architecture decisions, ADRs, access-control policy docs
├── src/
│   ├── auth/          # Passport setup, strategy configs, session helpers
│   ├── abilities/     # CASL ability factories, role definitions, conditions
│   ├── routes/        # Express route handlers (guarded by auth + ability middleware)
│   ├── models/        # Database models / Prisma schema
│   ├── middleware/     # Auth guards, ability injection, audit logging
│   ├── services/      # Business logic for archival records, user management
│   └── utils/         # Shared helpers
├── tests/
│   ├── unit/          # Unit tests (ability checks, strategy logic)
│   ├── integration/   # Integration tests (route-level auth + authz)
│   └── fixtures/      # Seed data, mock users, sample records
├── package.json
└── README.md
```

## Getting Started

```bash
# Clone the repository
git clone https://github.com/zhub9006/archival-access-portal.git
cd archival-access-portal

# Install dependencies
npm install

# Copy environment template
cp config/.env.example config/.env

# Run in development mode
npm run dev
```

## Access Control Model

The portal uses a layered access-control model:

1. **Authentication** (Passport.js) — verifies *who* the user is.
2. **Authorization** (CASL) — determines *what* the user can do, based on:
   - **Role** — e.g., `public`, `researcher`, `archivist`, `admin`
   - **Conditions** — e.g., record sensitivity level, collection restriction flags, user clearance
   - **Field-level rules** — e.g., a researcher may view metadata but not restricted notes

Example CASL ability definition:

```js
const { AbilityBuilder, createMongoAbility } = require('@casl/ability');

function defineAbilityFor(user) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

  can('read', 'ArchivalRecord', { sensitivity: 'public' });

  if (user.role === 'researcher') {
    can('read', 'ArchivalRecord', { sensitivity: { $in: ['public', 'restricted'] } });
    cannot('read', 'ArchivalRecord', { sensitivity: 'confidential' });
    can('download', 'ArchivalRecord', { sensitivity: 'public' });
  }

  if (user.role === 'archivist') {
    can('manage', 'ArchivalRecord');
    cannot('delete', 'ArchivalRecord'); // even archivists can't delete
  }

  if (user.role === 'admin') {
    can('manage', 'all');
  }

  return build();
}
```

## Inspiration & Related Projects

- [Archivematica](https://github.com/artefactual/archivematica) — Digital preservation system
- [AtoM](https://github.com/artefactual/atom) — Archival description & public access
- [DSpace](https://github.com/DSpace/DSpace) — Institutional repository platform
- [Samvera / Hyku](https://github.com/samvera/hyku) — Multi-tenant repository for cultural heritage
- [Papermerge](https://github.com/ciur/papermerge) — Document management for digital archives

## License

MIT
