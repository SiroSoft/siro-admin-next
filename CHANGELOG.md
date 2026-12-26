# Changelog — siro-admin-next

## [Unreleased]

### Fixed
- Footer `CORE_VERSION` 1.6.4 → 1.6.7 (current sirosoft/core release,
  2026-12-24 security patch). README installer link pointed at the
  private siro-installer repo (404 for the public); now links to
  https://sirophp.com/install.
- Login footer showed a stale core version (`core v1.0.6`); updated
  `CORE_VERSION` to `1.6.4` to match the deployed sirosoft/core.
- CI red on master: `next lint` no longer exists in Next 16 — replaced with
  real ESLint (`eslint` + `eslint-config-next`, `npm run lint`); 12 lint
  errors fixed (`no-explicit-any`, `set-state-in-effect`, `no-require-imports`).
- `docs/openapi.json` restored the 3 endpoints the app calls but the spec
  was missing (`/api/auth/verify-email/resend`, `/api/server/info`,
  `/api/upload/avatar`, verified against the skeleton backend routes) and
  removed the phantom `/api/health` (health lives at root `/health`,
  `/health/live`, `/health/ready`); regenerated `src/types/api.ts`.
- Settings Server Info card read `php_version` / `db_driver` /
  `current_time`, which the backend never returns — now reads the real
  `php` / `db` / `time` fields.
- Aligned the package version to 1.0.1 (CHANGELOG already said 1.0.1);
  CI Node 20 → 24; added `"type": "module"` (vitest ESM/CJS warning gone).

## [1.0.1] - 2026-09-13

### Fixed (via backend)
- File uploads (`upload.service.ts`, multipart/form-data) were rejected
  with 415 by backends on sirosoft/core ≤1.0.6. Requires backend
  `sirosoft/core ^1.0.7` — no template code change needed (verified:
  vitest 56 green).

## [1.0.0] - 2026-06-15

### Added
- Initial release of Siro Admin Next.js
- Enterprise dashboard with stats cards and charts
- JWT auth with access + refresh token rotation
- 6 full CRUD modules: Users, Orders, Products, Posts, Categories, Tags
- Rich text editor (Tiptap), image upload, dark mode
- TanStack Query + Table, Zustand state management
- Auto-generated OpenAPI types
- E2E tests with Playwright, unit tests with Vitest
- Docker support
