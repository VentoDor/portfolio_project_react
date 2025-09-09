
# JobTrackr — Boilerplate

A learn-by-building Next.js (App Router, TS) project featuring:
- Redux Toolkit, Formik + Yup
- Axios with interceptors
- SCSS Modules + tokens
- Storybook
- Jest (unit tests only)
- Fake auth
- SQLite (better-sqlite3)

## Quick Start
```bash
pnpm i   # or npm i / yarn
pnpm dev
```
Open http://localhost:3000

### Storybook
```bash
pnpm storybook
```

### Tests
```bash
pnpm test
```

### Notes
- First launch creates `data/jobtrackr.sqlite` and schema.
- API endpoints: `/api/auth/login` and `/api/jobs`.
