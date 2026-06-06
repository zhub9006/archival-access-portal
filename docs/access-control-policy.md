# Access Control Policy

## Sensitivity Levels

| Level | Description | Who Can View |
|-------|-------------|-------------|
| `public` | Open to all | Everyone (including unauthenticated) |
| `restricted` | Requires researcher status or higher | researcher, archivist, admin |
| `confidential` | Highly sensitive materials | archivist, admin |

## Per-Role Capability Matrix

| Action | public | researcher | archivist | admin |
--------|--------|-----------|-----------|--------|
| Read public records | ✅ | ✅ | ✅ | ✅ |
| Read restricted records | ❌ | ✅ | ✅ | ✅ |
| Read confidential records | ❌ | ❌ | ✅ | ✅ |
| Download public records | ❌ | ✅ | ✅ | ✅ |
| Download restricted records | ❌ | ❌ | ✅ | ✅ |
| Update record metadata | ❌ | ❌ | ✅ | ✅ |
| Delete records | ❌ | ❌ | ❌ | ✅ |
| Manage users | ❌ | ❌ | ❌ | ✅ |

## Field-Level Restrictions

- **Researchers** cannot see `internalNotes` or `appraisalValue` fields on any record.
- **Archivists** can see all fields but cannot modify `accessionDate`.
- **Admins** have full field access.
