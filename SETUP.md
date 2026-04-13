# Etrenzik Platform — Complete Setup Guide
# ==========================================
# Next.js 14 | LED Lighting + AI/MCP Platform
# Project Location: C:\etrenzik-platform\

## STEP 1: Install Node.js

Download and install **Node.js 18 LTS or 20 LTS** from:
🔗 https://nodejs.org/en/download/

- Choose "Windows Installer (.msi)" — the 64-bit LTS version
- Accept all defaults during installation
- After install, **restart PowerShell or Command Prompt**

Verify installation:
```powershell
node --version   # Should show v18.x.x or v20.x.x
npm --version    # Should show 9.x.x or 10.x.x
```

---

## STEP 2: Install Dependencies

Open PowerShell, navigate to the project folder, and run:

```powershell
cd C:\etrenzik-platform
npm install
```

This installs ~300MB of packages. Takes 3–5 minutes on first run. You'll see a progress bar.

---

## STEP 3: Configure Environment Variables

Copy the example file and fill in your API keys:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

**Required variables (must set to use AI chat):**
```
OPENAI_API_KEY=sk-...        # Get from platform.openai.com
NEXTAUTH_SECRET=<random>     # Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
NEXTAUTH_URL=http://localhost:3000
```

**Required for email automation:**
```
RESEND_API_KEY=re_...        # Get from resend.com (free tier: 100 emails/day)
RESEND_FROM_EMAIL=info@etrenzik.com
```

**Database (PostgreSQL):**
```
DATABASE_URL=postgresql://user:password@localhost:5432/etrenzik
```

Free hosted options: Supabase (supabase.com), Neon (neon.tech), Railway (railway.app)

**Optional (enhanced features):**
```
STRIPE_SECRET_KEY=sk_...     # Stripe payments
STRIPE_WEBHOOK_SECRET=whsec_...
REDIS_URL=redis://localhost:6379  # For workflow queue (use Upstash for cloud)
```

---

## STEP 4: Set Up Database (Optional for dev — needed for production)

If you have PostgreSQL installed or a cloud DB:

```powershell
# Install Prisma CLI globally
npm install -g prisma

# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

> **Skip for now**: The platform runs fully without a database — it uses in-memory storage for products and leads so you can demo everything immediately.

---

## STEP 5: Start Development Server

```powershell
cd C:\etrenzik-platform
npm run dev
```

Open your browser to: **http://localhost:3000**

You'll see the full Etrenzik platform running!

---

## STEP 6: Test Key Features

| Feature | URL |
|---------|-----|
| Homepage | http://localhost:3000 |
| Product Catalog | http://localhost:3000/products |
| Energy/ROI Calculator | http://localhost:3000/energy |
| Services | http://localhost:3000/services |
| Contact Form | http://localhost:3000/contact |
| About | http://localhost:3000/about |
| Blog | http://localhost:3000/blog |
| Admin Dashboard | http://localhost:3000/dashboard |
| AI Chat | Click the floating button (bottom-right) |
| MCP Tool List | http://localhost:3000/api/mcp |
| API: Products | http://localhost:3000/api/products |
| Site Map | http://localhost:3000/sitemap.xml |

---

## DEPLOYMENT: Vercel (Recommended — Free Tier)

Vercel is made by the Next.js team. It's the easiest and cheapest option.

### Option A: Deploy via Vercel CLI

```powershell
npm install -g vercel
vercel login
vercel --prod
```

Follow the prompts. Vercel auto-detects Next.js and configures everything.

### Option B: Deploy via GitHub

1. Create a free GitHub account at github.com
2. Create a new repository
3. Push your code:
   ```powershell
   cd C:\etrenzik-platform
   git init
   git add .
   git commit -m "Initial Etrenzik platform"
   git remote add origin https://github.com/YOURUSERNAME/etrenzik-platform.git
   git push -u origin main
   ```
4. Go to vercel.com → "New Project" → Import your GitHub repo
5. Add your environment variables in Vercel Dashboard → Settings → Environment Variables
6. Click Deploy

### Add Custom Domain (etrenzik.com)

In Vercel Dashboard → Your Project → Settings → Domains:
- Add `etrenzik.com` and `www.etrenzik.com`
- Update your DNS records at your registrar (GoDaddy/Namecheap/etc.) to point to Vercel

---

## DEPLOYMENT: Railway (Full Stack with DB + Redis)

Railway runs Node.js + PostgreSQL + Redis on one platform — perfect for the full workflow automation system.

```powershell
npm install -g @railway/cli
railway login
railway init
railway up
```

Add services in Railway Dashboard: PostgreSQL, Redis. Copy connection strings to environment variables.

---

## DEPLOYMENT: Self-Hosted VPS (DigitalOcean, Linode, AWS EC2)

```bash
# On your VPS (Ubuntu 22.04):
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2

# Clone/upload your project files to /var/www/etrenzik
cd /var/www/etrenzik
npm install
npm run build
pm2 start npm --name "etrenzik" -- start
pm2 startup
pm2 save
```

Use Nginx as reverse proxy to port 3000. Install SSL with Let's Encrypt (certbot).

---

## PRODUCTION CHECKLIST

Before going live, complete this checklist:

- [ ] Set all required environment variables
- [ ] Change `NEXTAUTH_SECRET` to a secure random 32-char string
- [ ] Set `WORKFLOW_WEBHOOK_SECRET` to a secure token
- [ ] Run `npx prisma db push` to initialize the database
- [ ] Test the AI chat (needs `OPENAI_API_KEY`)
- [ ] Test the contact form (sends data to `/api/leads`)
- [ ] Set up Google Analytics (add `NEXT_PUBLIC_GA_ID` to .env)
- [ ] Enable Resend email (set `RESEND_API_KEY`)
- [ ] Point etrenzik.com DNS to your deployed URL
- [ ] Submit sitemap to Google Search Console: https://search.google.com/search-console
- [ ] Add Google verification meta tag (in `src/app/layout.tsx`)
- [ ] Test mobile responsiveness on real device
- [ ] Check page speed at pagespeed.web.dev

---

## ARCHITECTURE OVERVIEW

```
C:\etrenzik-platform\
├── src\
│   ├── app\                    Next.js App Router pages
│   │   ├── page.tsx            Homepage
│   │   ├── products\           Product catalog + detail pages
│   │   ├── services\           Services page
│   │   ├── energy\             Energy portal + ROI calculator
│   │   ├── about\              About page
│   │   ├── contact\            Contact form
│   │   ├── blog\               SEO blog
│   │   ├── dashboard\          Admin dashboard
│   │   ├── sitemap.ts          Dynamic XML sitemap
│   │   ├── robots.ts           robots.txt
│   │   └── api\
│   │       ├── chat\           AI chat (GPT-4o + MCP tools)
│   │       ├── leads\          Lead capture + scoring
│   │       ├── mcp\            MCP server HTTP endpoint
│   │       ├── products\       Product search API
│   │       └── workflows\      Workflow trigger API
│   ├── components\
│   │   ├── layout\             Header, Footer
│   │   ├── home\               Homepage sections
│   │   └── ai\                 ChatWidget (floating 24/7 AI)
│   ├── lib\
│   │   ├── data\products.ts    18 LED products (in-memory)
│   │   ├── energy\             ASHRAE, SREC, ROI calculations
│   │   ├── mcp\tools.ts        MCP tool registry (10 tools)
│   │   └── workflows\          Workflow engine (6 workflows)
│   └── types\index.ts          All TypeScript types
├── prisma\schema.prisma         Database schema (PostgreSQL)
├── .env.example                 Environment variable template
├── package.json
├── tailwind.config.ts
├── next.config.js
└── SETUP.md                    This file
```

---

## FEATURES INCLUDED

### AI System (24/7)
- Floating chat widget on every page
- GPT-4o powered with full product knowledge
- MCP agentic tool loop (up to 5 iterations)
- 10 MCP tools: search products, calc ROI, get rebates, capture leads, etc.
- HTTP MCP server at `/api/mcp` for external integrations

### Automated Workflow System
- 6 built-in workflows triggered automatically
- `wf-new-lead-nurture`: Email drip for new contacts (6 steps)
- `wf-hot-lead-escalate`: Fast-track for high-score leads (score ≥ 75)
- `wf-quote-followup`: 4-step follow-up sequence
- `wf-ai-chat-lead`: Triggered when AI chat captures email
- `wf-monthly-esg`: Scheduled monthly ESG reporting
- `wf-low-stock-alert`: Stock monitoring alerts

### Energy / SREC / ESG
- Live ROI calculator (energy page)
- ASHRAE 90.1-2019 LPD compliance checker
- DLC rebate estimator (state-specific)
- SREC revenue calculator
- ESG/CO₂ reduction metrics
- State incentive data (GA, NC, FL — DSIRE-sourced)
- Federal IECC, Georgia, California Title 24 code tables

### LED Product Catalog
- 18 SKUs (expandable — replace with Prisma DB)
- DLC, ENERGY STAR, UL flags
- Volume pricing tiers
- Full specs + applications
- In-stock status ("Norcross, GA")
- Filterable by category, DLC, search

### SEO
- Next.js App Router metadata API
- Open Graph + Twitter Cards
- JSON-LD LocalBusiness structured data (Google)
- Dynamic XML sitemap (all pages + products + blog posts)
- robots.txt
- Canonical URLs

---

## TROUBLESHOOTING

**`npm install` fails with ENOENT:**
Make sure you're in `C:\etrenzik-platform` and `package.json` exists.

**`npm run dev` fails with port 3000 in use:**
Run `npx kill-port 3000` then try again.

**AI chat returns static response:**
Set `OPENAI_API_KEY` in your `.env.local` file.

**Tailwind styles not loading:**
Make sure `postcss.config.js` exists (it's in the project root).

**TypeScript errors on build:**
Run `npm run lint` to see specific errors. Most are harmless for development.

---

## SUPPORT

Platform built by GitHub Copilot for Etrenzik, Inc.
6135 Jimmy Carter Blvd, Norcross, GA 30071
(770) 448-8880 | info@etrenzik.com
