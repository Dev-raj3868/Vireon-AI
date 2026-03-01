
# Vireon AI — Full Production SaaS Platform

## Phase 1: Foundation & Brand Setup
- Copy the uploaded logo to `src/assets/` and use it across the app
- Set up the design system: blue/black brand colors matching the logo, glass effects, premium typography, smooth animations
- Configure dark/light mode with light as default
- Create reusable layout components (Navbar, Footer, animated section wrappers)

## Phase 2: Public Website Pages
- **Home (/)** — Hero with animated headline "Predict Your Content Before You Post", CTA buttons, feature highlights (Viral Score AI, Revenue Simulator, Competitor Gap Finder, Thumbnail CTR Predictor, Script Optimizer), animated mock virality gauge demo, pricing cards (Free/Pro/Agency), FAQ accordion, footer with social links
- **Features (/features)** — Detailed breakdown of each AI module with visuals
- **Pricing (/pricing)** — Full pricing comparison table with feature matrix
- **Demo (/demo)** — Interactive demo showing mock predictions with animated gauges and charts
- **Blog (/blog)** — Blog listing page with sample posts
- **About (/about)** — Company story, mission, team section
- **Contact (/contact)** — Contact form with validation

## Phase 3: Backend & Auth (Supabase)
- Enable Lovable Cloud / Supabase
- Set up email/password and Google OAuth authentication
- Create Login (/login) and Signup (/signup) pages
- Create profiles table with user metadata
- Create user usage tracking table (predictions per day for free tier limits)
- Set up RLS policies and secure dashboard routing
- Create user_roles table for subscription-based access control

## Phase 4: Dashboard Shell
- Platform selection screen (YouTube, Instagram, TikTok, LinkedIn, X) shown after first login
- Sidebar navigation: Overview, Viral Predictor, Revenue Simulator, Topic Explorer, Competitor Gap, Thumbnail AI, Script Optimizer, Analytics, Settings, Billing
- Responsive dashboard layout with collapsible sidebar
- Overview page with usage stats and quick-action cards

## Phase 5: AI-Powered Feature Modules (via Lovable AI)
- **Viral Predictor** — Form inputs (title, description, thumbnail, country, platform) → Edge function calls Lovable AI → Returns virality score with animated gauge, 48-hour projection, engagement estimates, risk factors, improvement tips
- **Revenue Simulator** — Inputs (predicted views, niche, country distribution, platform) → AI-generated revenue projections (best/average/worst case) with interactive Recharts graphs and sponsor potential
- **Topic Explorer** — Trending topics by niche, rising keywords, competition scores, seasonal tags; filterable by platform and country
- **Competitor Gap Analyzer** — Input competitor handle → AI analysis of overused/missed topics, opportunity heatmap, weak content analysis with comparison charts
- **Thumbnail AI** — Image upload → AI returns predicted CTR%, emotion detection, eye focus analysis, color contrast score, improvement suggestions
- **Script Optimizer** — Paste script text → AI returns hook strength score, retention drop risk, emotional impact score, sponsor placement suggestions, optimization tips

## Phase 6: Stripe Payments & Billing
- Enable Stripe integration
- Create 3 subscription products: Free, Pro ($29/mo), Agency ($99/mo)
- Billing page in dashboard with current plan, usage, and upgrade/downgrade options
- Enforce free tier limits (3 predictions/day) with usage tracking
- Unlock all modules for Pro/Agency users

## Phase 7: Polish & Responsiveness
- Premium micro-interactions, glass morphism effects, smooth page transitions
- Fully responsive: desktop-optimized, tablet-friendly, mobile dashboard view
- Loading states, skeleton screens, error boundaries
- SEO meta tags on all public pages
- Brand tagline "Know Your Income Before You Upload" displayed throughout
