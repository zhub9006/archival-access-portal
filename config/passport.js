/**
 * Passport.js Strategy Configuration for Archival Access Portal
 *
 * Registers authentication strategies. Start with LocalStrategy
 * for development; add SAML / OAuth2 strategies for institutional
 * single sign-on in production.
 */

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
// const SamlStrategy = require('@node-saml/passport-saml').Strategy;
// const OAuth2Strategy = require('passport-oauth2').Strategy;

/**
 * Configure Passport with the active strategies.
 * @param {object} deps - { User model / service }
 */
function configurePassport({ findUserById, findUserByUsername }) {
  // ── Serialize / Deserialize ─────────────────────
  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await findUserById(id);
      done(null, user || false);
    } catch (err) {
      done(err);
    }
  });

  // ── Local Strategy ─────────────────────────────
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await findUserByUsername(username);
        if (!user) return done(null, false, { message: 'Unknown user' });
        if (!user.validPassword(password)) {
          return done(null, false, { message: 'Invalid password' });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  // ── SAML Strategy (uncomment for institutional SSO) ──
  // passport.use(new SamlStrategy({ ... }, (profile, done) => { ... }));

  // ── OAuth2 Strategy (uncomment for OAuth provider) ──
  // passport.use(new OAuth2Strategy({ ... }, (accessToken, refreshToken, profile, done) => { ... }));

  return passport;
}

module.exports = { configurePassport };
