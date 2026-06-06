/**
 * CASL Ability Definitions for Archival Access Portal
 *
 * This file exports a factory function that creates a CASL Ability
 * instance for a given authenticated user. Roles and conditions
 * control access to archival records at the action, subject, and
 * field level.
 */

const { AbilityBuilder, createMongoAbility } = require('@casl/ability');

const ROLES = {
  PUBLIC: 'public',
  RESEARCHER: 'researcher',
  ARCHIVIST: 'archivist',
  ADMIN: 'admin',
};

/**
 * Define a CASL Ability for the given user.
 * @param {{ id: string, role: string, clearance: string[] }} user
 */
function defineAbilityFor(user) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

  // ── Public (unauthenticated or base-level) ──────
  can('read', 'ArchivalRecord', { sensitivity: 'public' });

  // ── Researcher ──────────────────────────────────
  if (user.role === ROLES.RESEARCHER) {
    can('read', 'ArchivalRecord', {
      sensitivity: { $in: ['public', 'restricted'] },
    });
    cannot('read', 'ArchivalRecord', { sensitivity: 'confidential' });
    can('download', 'ArchivalRecord', { sensitivity: 'public' });
    can('request', 'ArchivalRecord', { sensitivity: 'restricted' });
  }

  // ── Archivist ───────────────────────────────────
  if (user.role === ROLES.ARCHIVIST) {
    can('read', 'ArchivalRecord'); // all sensitivity levels
    can('update', 'ArchivalRecord', ['title', 'description', 'metadata']);
    can('download', 'ArchivalRecord');
    cannot('delete', 'ArchivalRecord'); // deletion requires admin
  }

  // ── Admin ───────────────────────────────────────
  if (user.role === ROLES.ADMIN) {
    can('manage', 'all');
  }

  return build();
}

module.exports = { defineAbilityFor, ROLES };
