# AgroMap - Drone Solutions Website

Modern, responsive website for drone mapping services specializing in precision agriculture, topography, and livestock management.

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.6 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## 📋 Features

- ✅ Responsive design optimized for all devices
- ✅ Modern animations and gradient effects
- ✅ Contact form with database integration
- ✅ 9 specialized service offerings
- ✅ Project showcase with case studies
- ✅ Client testimonials
- ✅ SEO optimized

## 🛠️ Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd drone-webpage
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` with your Supabase credentials.

4. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

1. Create a Supabase project at [https://supabase.com](https://supabase.com)
2. Run the SQL schema from `supabase-schema.sql` in your Supabase SQL Editor
3. Get your project URL and anon key from Project Settings > API
4. Add them to your `.env.local` file

## 🚢 Deployment to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## 📁 Project Structure

```
drone-webpage/
├── app/
│   ├── api/clientes/          # Contact form API endpoint
│   ├── contacto/              # Contact page
│   ├── proyectos/             # Projects showcase
│   ├── quienes-somos/         # About page
│   ├── servicios/             # Services page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/
│   ├── Navbar.tsx             # Navigation
│   └── Footer.tsx             # Footer
├── lib/
│   └── supabase.ts            # Supabase client
└── supabase-schema.sql        # Database schema
```

## 🎨 Pages

- **Home** (`/`): Hero, featured services, technology highlights
- **Services** (`/servicios`): 9 specialized drone services
- **Projects** (`/proyectos`): Case studies and testimonials
- **About** (`/quienes-somos`): Company info and values
- **Contact** (`/contacto`): Contact form with DB integration
