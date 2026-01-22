
# FreeFoundry - Micro-SaaS Platform

Welcome to FreeFoundry, a production-ready multi-tool micro-SaaS website offering a suite of free tools for builders.

## Tech Stack

- **Frontend:** React 18 (TypeScript), Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **PDF Generation:** jsPDF
- **Charts:** Recharts

This project is built to be deployed on a 100% free and open-source stack. The backend is designed to be compatible with services like Supabase or Firebase on their free tiers.

## Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn

### Installation

1.  **Clone the repository (or extract the provided files):**

    ```bash
    git clone https://github.com/your-repo/freefoundry.git
    cd freefoundry
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

### Running the Development Server

To start the local development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

## Backend Setup (Optional - for full functionality)

This frontend code uses `localStorage` to simulate a backend. To connect to a real backend like Supabase:

1.  **Create a Supabase Project:**
    - Go to [supabase.com](https://supabase.com) and create a new project on the free tier.
    - Go to `Project Settings` > `API` and find your Project URL and `anon` public key.

2.  **Set up Environment Variables:**
    - Create a `.env` file in the root of your project.
    - Add your Supabase credentials:
      ```
      VITE_SUPABASE_URL=YOUR_PROJECT_URL
      VITE_SUPABASE_ANON_KEY=YOUR_ANON_PUBLIC_KEY
      ```
    - **Note:** The `VITE_` prefix is required for Vite to expose these variables to the frontend.

3.  **Database Schema:**
    - Go to the `SQL Editor` in your Supabase dashboard and run the SQL to create your tables. You will need tables for `users`, `invoices`, `bio_links`, etc.

4.  **Integrate Supabase Client:**
    - Install the Supabase client library: `npm install @supabase/supabase-js`.
    - Create a utility file (e.g., `lib/supabaseClient.ts`) to initialize the client.
    - Replace all `localStorage` logic with API calls to your Supabase backend.

## Deployment (ZERO-COST)

You can deploy this application for free on services like Cloudflare Pages, Vercel, or Netlify.

### Deploying to Cloudflare Pages

1.  Push your code to a GitHub, GitLab, or Bitbucket repository.
2.  Log in to your Cloudflare dashboard and go to `Workers & Pages`.
3.  Click `Create application` > `Pages` > `Connect to Git`.
4.  Select your repository.
5.  Configure the build settings:
    - **Framework preset:** `Vite`
    - **Build command:** `npm run build`
    - **Build output directory:** `dist`
6.  (Optional) Add your environment variables (e.g., `VITE_SUPABASE_URL`) in `Settings` > `Environment variables`.
7.  Click `Save and Deploy`.

Cloudflare will automatically build and deploy your site.

---

This README provides the necessary guidance to get the FreeFoundry application running locally and deployed on a free hosting provider, fulfilling the project requirements.
