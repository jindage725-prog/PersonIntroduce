# Personal Portfolio CMS

A modern, full-stack personal portfolio website with a built-in Admin CMS. Built with Next.js 14, Prisma, Tailwind CSS, and Shadcn/UI.

## 🚀 One-Click Deployment

You can deploy this project to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_GITHUB_USERNAME%2FYOUR_REPO_NAME&env=DATABASE_URL,AUTH_SECRET&project-name=portfolio-cms&repository-name=portfolio-cms)

**Note:** You need to replace `YOUR_GITHUB_USERNAME` and `YOUR_REPO_NAME` in the link above after you push this code to your own GitHub repository.

## 🛠️ Features

- **Public Portfolio**: Hero section, About Me (Markdown), Experience Timeline, Projects Grid (with Details), Contact Form.
- **Admin Dashboard**: secure login, manage profile, experience, and projects.
- **Tech Stack**: Next.js 14 (App Router), Prisma (MySQL/Postgres), Tailwind CSS, Shadcn/UI, NextAuth.js.
- **i18n**: English & Chinese support.

## 📦 Local Development

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Set up environment variables:
    Copy `.env.example` to `.env` and fill in your database credentials.

3.  Initialize database:
    ```bash
    npx prisma db push
    node prisma/seed.ts
    node prisma/seed-resume.ts
    ```

4.  Run development server:
    ```bash
    npm run dev
    ```

## ☁️ Deployment Guide (Vercel + Vercel Postgres)

1.  **Push to GitHub**: Upload this code to a new GitHub repository.
2.  **Deploy on Vercel**:
    - Go to Vercel Dashboard -> Add New Project.
    - Import your GitHub repository.
    - **Database**: In the configuration step, click "Add" under Storage and select **Vercel Postgres** (or TiDB/PlanetScale). Vercel will automatically add the `DATABASE_URL` and other env vars.
    - **Environment Variables**: Add `AUTH_SECRET` (generate one with `openssl rand -base64 32`).
3.  **Build**: Click Deploy.
4.  **Post-Deploy Setup**:
    - Once deployed, go to the Vercel project settings -> **Settings** -> **Build & Development Settings**.
    - Change **Build Command** to: `npx prisma generate && npx prisma db push && next build` (to ensure DB schema is synced).
    - Redeploy (or wait for next push).
    - Run seeds locally pointing to the remote DB, or use Vercel Console.
