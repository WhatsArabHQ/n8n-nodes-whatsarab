/**
 * The WhatsArab public API surface this package uses, in one place so the
 * credential test and the node can never drift apart.
 * Source of truth: the WhatsArab API reference (https://whatsarab.com/docs).
 */

/** Used whenever the credential's Base URL is left empty. */
export const DEFAULT_BASE_URL = 'https://whatsarab.com';

/** This package's version — kept equal to package.json by a test. */
export const NODE_VERSION = '0.2.3';
/** Sent on every authenticated request (the credential adds it), so the
 *  platform can count which client a workspace uses — no request content is
 *  recorded. Format: whatsarab-<client>/<version>. */
export const USER_AGENT = `whatsarab-n8n/${NODE_VERSION}`;

export const NUMBERS_PATH = '/api/numbers';
export const TEMPLATES_PATH = '/api/templates';
export const MESSAGES_PATH = '/api/messages';
/** POST multipart upload → media id (scope `send`); GET /{id} incoming media bytes (scope `read` or `send`). */
export const MEDIA_PATH = '/api/media';
/** POST upsert; /{phone} read; /{phone}/tags add; /{phone}/tags/{tag} remove. Scope `send` (read: `read` or `send`). */
export const CONTACTS_PATH = '/api/contacts';
/** GET list, POST subscribe (secret returned once), DELETE /{id} unsubscribe. Scope `full`. */
export const WEBHOOKS_PATH = '/api/webhooks';

/**
 * The same base-URL rule as an n8n expression, for places that only accept
 * expressions (the credential test): empty → DEFAULT_BASE_URL, trailing
 * slashes stripped. Must stay equivalent to joinUrl() in requests.ts.
 */
export const BASE_URL_EXPRESSION = `={{ String($credentials.baseUrl || "${DEFAULT_BASE_URL}").replace(/\\/{1,256}$/, "") }}`;
