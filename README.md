# Student Management System

A web application developed by Zyvorith Technologies using Next.js and Firebase.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Firebase Authentication
- Firebase Admin SDK
- Zustand
- Lucide React

## Getting Started

### Install Dependencies

```bash
npm install
```

### Configure Firebase

Create a `.env.local` file in the project root.

Use `.env.example` as a reference and add your own Firebase configuration values.

Never commit `.env.local` or private credentials to GitHub.

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

- `npm run dev` — Start development server.
- `npm run build` — Create production build.
- `npm run start` — Start production server.
- `npm run lint` — Run ESLint.

## Project Structure

```text
src/
  app/
    dashboard/
    login/
    signup/
  lib/
    firebase/
      admin.ts
      auth.ts
      client.ts
```

## Security

- Keep Firebase credentials private.
- Never upload `.env.local`.
- Configure Firebase security rules before production.
- Implement server-side authentication and authorization before production use.

## Deployment

The application can be deployed on Vercel or another platform supporting Next.js.

Configure the required Firebase environment variables in the deployment platform.