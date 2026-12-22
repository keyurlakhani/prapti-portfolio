# Prapti Golakiya — Angular atelier

Local rebuild of [praptigolakiya.com](https://www.praptigolakiya.com/) with Angular 22, a 3D fashion atelier on `/projects`, and editorial case-study pages.

## Requirements

- Node.js 24.15+ (this machine uses a user-local install at `~/.local/node`)
- npm 11+

## Run locally

```bash
export PATH="$HOME/.local/node/bin:$PATH"
cd /Users/krishnapatel/keyur/project
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Routes

- `/` cinematic home
- `/projects` 3D atelier, with a list fallback for small screens, reduced motion, or no WebGL
- `/projects/:slug` case study
- `/about` bio and contact
