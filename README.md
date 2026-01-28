# ShortTrack - Modern URL Shortener & Analytics

ShortTrack is a sleek, premium URL shortening application powered by **Supabase**. It offers secure user authentication, personalized link management, and real-time click analytics with a high-performance redirection engine.

## 🚀 Features

- **User Authentication**: Secure sign-up and login powered by Supabase Auth.
- **Instant Shortening**: Transform long URLs into clean, shareable links.
- **Custom Slugs**: Create memorable, personalized short links.
- **Dynamic Redirection**: High-speed `/s/:slug` redirection with automatic click tracking.
- **Deep Analytics**: Rich, interactive charts visualizing traffic trends over 30 days.
- **Cross-Browser Reliable**: Engineered to work seamlessly across all modern browsers.
- **Premium UI**: Ultra-refined design with glassmorphism, smooth animations, and a responsive layout.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Backend/DB**: [Supabase](https://supabase.com/) (Auth, PostgreSQL)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Styling**: Vanilla CSS (Custom Design System) + Tailwind (Utility)
- **Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 💻 Run Locally

**Prerequisites:** Node.js (v18+)

1. **Clone & Install:**
   ```bash
   git clone <repository-url>
   cd url-shortener
   npm install
   ```

2. **Environment Setup:**
   Create a `.env.local` file with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Database Schema:**
   Run the SQL provided in the project documentation within your Supabase SQL Editor to set up the `links` table and RLS policies.

4. **Start Development:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `src/components`: Premium UI components (`Dashboard`, `LoginPage`, `AnalyticsModal`).
- `src/services`: Supabase client and API service layer.
- `src/components/ui`: Reusable design system components (`Button`, `Input`, `ErrorBoundary`).
- `src/Redirector.tsx`: The high-speed redirection logic.
- `src/types.ts`: Core data structures.

