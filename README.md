<div align="center">

<img src="https://img.shields.io/badge/ETRENZIK-SmartHome-00d4ff?style=for-the-badge&labelColor=050510&color=00d4ff" />

# 🏠 Etrenzik Smart Home Platform

### Next-Generation Smart Home Automation Website

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-Proprietary-ff4545?style=flat-square)](./LICENSE)
[![Status](https://img.shields.io/badge/Status-Live-39ff14?style=flat-square)](https://etrenzik.com)

<br/>

> A premium smart home automation marketing and service platform built with **Next.js App Router**, **TypeScript**, and a fully custom **neon/glassmorphism design system** — covering 9 smart home service verticals from audio and security to climate and outdoor AV.

<br/>

[🌐 Live Site](https://etrenzik.com/smart-home) · [📋 Services](#-smart-home-services) · [🏗️ Architecture](#%EF%B8%8F-architecture) · [🚀 Getting Started](#-getting-started) · [📁 Project Structure](#-project-structure)

</div>

---

## 📋 Table of Contents

| # | Section | Description |
|---|---------|-------------|
| 1 | [✨ Overview](#-overview) | What this platform is and what it does |
| 2 | [🏠 Smart Home Services](#-smart-home-services) | All 9 service verticals with routes |
| 3 | [🏗️ Architecture](#%EF%B8%8F-architecture) | System design and page flow diagrams |
| 4 | [🎨 Design System](#-design-system) | Brand tokens, colors, and component library |
| 5 | [📁 Project Structure](#-project-structure) | Directory layout and file organization |
| 6 | [⚙️ Tech Stack](#%EF%B8%8F-tech-stack) | Technologies, frameworks, and libraries |
| 7 | [🚀 Getting Started](#-getting-started) | Installation and local development |
| 8 | [🔌 Environment Variables](#-environment-variables) | Required configuration |
| 9 | [🧩 Component Guide](#-component-guide) | Key components and their usage |
| 10 | [📡 API Routes](#-api-routes) | Backend endpoints |
| 11 | [🚢 Deployment](#-deployment) | Build and deploy to production |

---

## ✨ Overview

The **Etrenzik Smart Home Platform** is a full-stack Next.js website that markets and sells smart home automation services. It features:

- 🎯 **9 fully-built smart home service pages** with detailed content from real PDF documentation
- 💎 **Premium glassmorphism UI** with neon glow effects, animated orbs, and custom CSS components
- 🤖 **AI Chat Widget** powered by OpenAI/Claude/Ollama multi-provider system
- 📊 **Partner Dashboard** with Prisma ORM and session-based authentication
- ⚡ **Performance-first** design: App Router, server components, image optimization
- 🔐 **Security hardened**: CSP headers, OWASP-aligned practices, input validation

---

## 🏠 Smart Home Services

Each service has a dedicated page with hero, feature cards, content split, and CTA sections.

| Color | Service | Route | Accent |
|-------|---------|-------|--------|
| 🔵 | **Whole Home Audio** | `/smart-home/whole-home-audio` | `#00d4ff` Cyan |
| 🟣 | **Home Theater** | `/smart-home/home-theater` | `#a855f7` Purple |
| 🟢 | **Networking & Wi-Fi + Starlink** | `/smart-home/networking-wifi` | `#39ff14` Green |
| 🟡 | **Smart Lighting & Climate** | `/smart-home/smart-lighting` | `#ffd700` Gold |
| 🟠 | **Outdoor AV & Lighting** | `/smart-home/outdoor-av` | `#ff8c00` Orange |
| 🔵 | **Smart Blinds** | `/smart-home/smart-blinds` | `#00d4ff` Cyan |
| 🟢 | **Garage Automation** | `/smart-home/garage-automation` | `#39ff14` Green |
| 🔴 | **Security & Cameras** | `/smart-home/security-cameras` | `#ff4545` Red |
| ⚪ | **Smart Home Hub** | `/smart-home` | All accents |

---

## 🏗️ Architecture

### Site Navigation Flow

```mermaid
flowchart TD
    A([🌐 etrenzik.com]) --> B[🏠 Homepage]
    B --> C[Smart Home Section]
    B --> D[Services Section]
    B --> E[Products Preview]
    B --> F[Energy Section]

    C --> G{/smart-home}
    G --> H[/whole-home-audio]
    G --> I[/home-theater]
    G --> J[/networking-wifi]
    G --> K[/smart-lighting]
    G --> L[/outdoor-av]
    G --> M[/smart-blinds]
    G --> N[/garage-automation]
    G --> O[/security-cameras]

    H & I & J & K & L & M & N & O --> P([📞 /contact])

    style A fill:#050510,color:#00d4ff,stroke:#00d4ff
    style G fill:#0d0d1f,color:#00d4ff,stroke:#1a1a3e
    style P fill:#050510,color:#39ff14,stroke:#39ff14
    style B fill:#0d0d1f,color:#ffffff,stroke:#1a1a3e
```

---

### Component Architecture

```mermaid
flowchart LR
    subgraph Layout["🧱 Layout Layer"]
        L1[Header.tsx]
        L2[Footer.tsx]
        L3[ChatWidget.tsx]
    end

    subgraph Pages["📄 Page Layer (App Router)"]
        P1[page.tsx - Home]
        P2[smart-home/page.tsx]
        P3[smart-home/[service]/page.tsx]
        P4[services/page.tsx]
    end

    subgraph Components["🧩 Component Layer"]
        C1[HeroSection]
        C2[SmartHomeSection]
        C3[ServicesSection]
        C4[StatsSection]
        C5[CTASection]
    end

    subgraph Data["🗄️ Data Layer"]
        D1[Prisma ORM]
        D2[NextAuth Session]
        D3[API Routes /api/*]
    end

    Layout --> Pages
    Pages --> Components
    Components --> Data

    style Layout fill:#1a1a3e,color:#00d4ff,stroke:#00d4ff
    style Pages fill:#0d0d1f,color:#ffd700,stroke:#ffd700
    style Components fill:#050510,color:#39ff14,stroke:#39ff14
    style Data fill:#0d0d1f,color:#a855f7,stroke:#a855f7
```

---

### Smart Home Page Template Flow

```mermaid
flowchart TD
    A["/smart-home/[service]"] --> B

    subgraph Template["📐 Page Template"]
        B["🎬 Hero Section
        ─────────────
        Breadcrumb Nav
        Accent Badge
        H1 with Gradient
        Description
        CTA Buttons"]
        B --> C["─── led-line ───"]
        C --> D["✨ Feature Cards
        ─────────────
        4 × glow-card
        Icon + Title + Desc"]
        D --> E["─── led-line ───"]
        E --> F["📋 Split Content
        ─────────────
        Description LEFT
        glass-card Checklist RIGHT"]
        F --> G["─── led-line ───"]
        G --> H["📣 CTA Section
        ─────────────
        Section Icon
        Title & Subtitle
        Primary + Secondary Buttons"]
    end

    style Template fill:#0d0d1f,stroke:#1a1a3e,color:#ffffff
    style B fill:#050510,color:#00d4ff,stroke:#00d4ff
    style D fill:#050510,color:#39ff14,stroke:#39ff14
    style F fill:#050510,color:#ffd700,stroke:#ffd700
    style H fill:#050510,color:#ff4545,stroke:#ff4545
```

---

### Request / Response Flow

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant N as ⚡ Next.js
    participant SC as 🖥️ Server Component
    participant DB as 🗄️ Prisma / DB
    participant AI as 🤖 AI Chat

    U->>N: GET /smart-home/security-cameras
    N->>SC: Render page.tsx (server)
    SC-->>N: Static HTML + metadata
    N-->>U: Streamed HTML response

    U->>N: POST /api/chat
    N->>AI: Forward message
    AI-->>N: Stream response chunks
    N-->>U: SSE stream

    U->>N: POST /api/contact
    N->>DB: Save lead via Prisma
    DB-->>N: Confirmation
    N-->>U: 200 OK
```

---

## 🎨 Design System

### Brand Color Palette

```
Brand Primary  ████  #00d4ff  Electric Cyan      — Primary CTAs, links, headings
Brand Secondary████  #0070f3  Electric Blue      — Secondary elements
Brand Accent   ████  #39ff14  Neon Green         — Highlights, success states
Brand Gold     ████  #ffd700  Neon Gold          — Premium badges, alerts
Brand Dark     ████  #050510  Deep Space Black   — Page background
Brand Card     ████  #0d0d1f  Dark Navy          — Card backgrounds
Brand Border   ████  #1a1a3e  Dark Border        — Dividers, card borders
Brand Muted    ████  #8892b0  Muted Slate        — Body text, subtitles
```

### Key CSS Component Classes

| Class | Purpose |
|-------|---------|
| `.btn-primary` | Cyan gradient CTA button with glow |
| `.btn-secondary` | Ghost button with cyan border |
| `.glass-card` | Frosted glass card with backdrop blur |
| `.glow-card` | Card with hover neon glow effect |
| `.section-pad` | Standard `py-20 px-4` section padding |
| `.container-max` | Max-width centered container |
| `.text-gradient` | Cyan → blue gradient text |
| `.text-gradient-green` | Green → cyan gradient text |
| `.badge-cyan / .badge-green / .badge-gold` | Small accent pills |
| `.led-line` | Full-width horizontal LED divider |
| `.orb` | Blurred radial gradient atmospheric orb |
| `.bg-grid` | Subtle dot-grid background overlay |
| `.section-title` | Orbitron display heading (3xl–5xl) |
| `.section-subtitle` | Muted body subtitle text |

### Typography

| Font | Variable | Usage |
|------|----------|-------|
| **Orbitron** | `font-display` | Headings, titles, badges |
| **Inter** | `font-sans` | Body text, paragraphs |
| **JetBrains Mono** | `font-mono` | Code, technical labels |

---

## 📁 Project Structure

```
etrenzik-platform/
├── 📁 src/
│   ├── 📁 app/                         # Next.js App Router
│   │   ├── 📄 page.tsx                 # Homepage
│   │   ├── 📄 layout.tsx               # Root layout + metadata
│   │   ├── 📄 globals.css              # Design system CSS
│   │   ├── 📁 smart-home/              # 🏠 Smart Home section
│   │   │   ├── 📄 page.tsx             # Smart Home hub
│   │   │   ├── 📁 whole-home-audio/    # Audio page
│   │   │   ├── 📁 home-theater/        # Theater page
│   │   │   ├── 📁 networking-wifi/     # Wi-Fi + Starlink page
│   │   │   ├── 📁 smart-lighting/      # Lighting + Climate page
│   │   │   ├── 📁 outdoor-av/          # Outdoor AV page
│   │   │   ├── 📁 smart-blinds/        # Motorized blinds page
│   │   │   ├── 📁 garage-automation/   # Garage door page
│   │   │   └── 📁 security-cameras/    # Security page
│   │   ├── 📁 services/                # LED services
│   │   ├── 📁 products/                # Product catalog
│   │   ├── 📁 energy/                  # Energy & ESG
│   │   ├── 📁 about/                   # About page
│   │   ├── 📁 blog/                    # Blog section
│   │   ├── 📁 contact/                 # Contact & leads
│   │   ├── 📁 dashboard/               # Partner dashboard
│   │   └── 📁 api/                     # API routes
│   ├── 📁 components/
│   │   ├── 📁 home/                    # Homepage section components
│   │   │   ├── 📄 SmartHomeSection.tsx # 🏠 Smart Home teaser grid
│   │   │   ├── 📄 HeroSection.tsx
│   │   │   ├── 📄 ServicesSection.tsx
│   │   │   ├── 📄 StatsSection.tsx
│   │   │   ├── 📄 ProductsPreview.tsx
│   │   │   ├── 📄 EnergySection.tsx
│   │   │   ├── 📄 WhyEtrenzik.tsx
│   │   │   ├── 📄 TestimonialsSection.tsx
│   │   │   └── 📄 CTASection.tsx
│   │   ├── 📁 layout/
│   │   │   ├── 📄 Header.tsx           # Global nav with Smart Home dropdown
│   │   │   └── 📄 Footer.tsx
│   │   └── 📁 ai/
│   │       └── 📄 ChatWidget.tsx       # AI chat assistant
│   ├── 📁 lib/                         # Utilities and helpers
│   └── 📁 types/                       # TypeScript type definitions
├── 📁 prisma/
│   └── 📄 schema.prisma                # Database schema
├── 📄 tailwind.config.ts               # Brand design tokens
├── 📄 next.config.js                   # Next.js configuration
└── 📄 package.json
```

---

## ⚙️ Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | Next.js | 14.2 | App Router, SSR, RSC |
| **Language** | TypeScript | 5.x | Type safety |
| **Styling** | Tailwind CSS | 3.x | Utility-first CSS |
| **ORM** | Prisma | Latest | Database access |
| **Auth** | NextAuth.js | 4.x | Session management |
| **Icons** | Lucide React | Latest | Icon library |
| **Fonts** | Orbitron + Inter | Google Fonts | Typography |
| **AI Chat** | OpenAI / Claude / Ollama | Multi-provider | Chat assistant |
| **Hosting** | Vercel / Cloudflare | — | Deployment |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or later
- **npm** 9.x or later
- **Git**

### 1. Clone the repository

```bash
git clone https://github.com/Etrenzik/SmartHome.git
cd SmartHome
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Configure environment variables

```bash
cp .env.example .env.local
# Edit .env.local with your values (see Environment Variables section)
```

### 4. Set up the database

```bash
npx prisma generate
npx prisma db push
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Smart Home Preview URLs

| Page | URL |
|------|-----|
| Homepage | `http://localhost:3000` |
| Smart Home Hub | `http://localhost:3000/smart-home` |
| Whole Home Audio | `http://localhost:3000/smart-home/whole-home-audio` |
| Home Theater | `http://localhost:3000/smart-home/home-theater` |
| Networking & Wi-Fi | `http://localhost:3000/smart-home/networking-wifi` |
| Smart Lighting | `http://localhost:3000/smart-home/smart-lighting` |
| Outdoor AV | `http://localhost:3000/smart-home/outdoor-av` |
| Smart Blinds | `http://localhost:3000/smart-home/smart-blinds` |
| Garage Automation | `http://localhost:3000/smart-home/garage-automation` |
| Security & Cameras | `http://localhost:3000/smart-home/security-cameras` |

---

## 🔌 Environment Variables

Create a `.env.local` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/etrenzik"

# Authentication (NextAuth)
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# AI Chat Providers (at least one required)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
OLLAMA_BASE_URL="http://localhost:11434"

# Site
NEXT_PUBLIC_SITE_URL="https://etrenzik.com"
```

---

## 🧩 Component Guide

### `SmartHomeSection` — Homepage teaser grid

```tsx
import SmartHomeSection from '@/components/home/SmartHomeSection'

// Displays an 8-card grid of all smart home services
// Each card links to the respective /smart-home/[service] page
<SmartHomeSection />
```

### Smart Home Page Template

Every `/smart-home/[service]/page.tsx` follows this structure:

```tsx
// 1. Metadata export (SEO)
export const metadata: Metadata = { title: '...', description: '...' }

// 2. Data constants (defined at file top)
const FEATURES = [{ icon, color, title, desc }, ...]
const SERVICES = ['Service description string', ...]

// 3. Page component sections:
// Hero → led-line → Feature Cards → led-line → Split Content → led-line → CTA
```

### Header Navigation

The header `NAV_ITEMS` array includes a **Smart Home** top-level dropdown:

```
Products     →  dropdown (7 items)
Services     →  dropdown (6 items, includes Smart Home)
Smart Home   →  dropdown (9 pages)   ← NEW
Energy & ESG
About
Blog
Contact
```

---

## 📡 API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/contact` | Save contact form leads |
| `POST` | `/api/chat` | AI chat (multi-provider) |
| `GET/POST` | `/api/auth/[...nextauth]` | Authentication |
| `GET` | `/api/products` | Product catalog |
| `GET` | `/api/dashboard` | Partner dashboard data |

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables on Vercel

Set all variables from the [Environment Variables](#-environment-variables) section in your Vercel dashboard under **Settings → Environment Variables**.

---

## 📊 Smart Home Service Coverage

```mermaid
pie title Smart Home Service Distribution
    "Security & Cameras" : 16
    "Networking & Wi-Fi" : 14
    "Home Theater" : 12
    "Smart Lighting & Climate" : 14
    "Whole Home Audio" : 12
    "Outdoor AV & Lighting" : 12
    "Garage Automation" : 10
    "Smart Blinds" : 10
```

---

<div align="center">

**Built with ❤️ by [Etrenzik](https://etrenzik.com)**

[![Website](https://img.shields.io/badge/🌐_etrenzik.com-Visit_Site-00d4ff?style=for-the-badge&labelColor=050510)](https://etrenzik.com/smart-home)
[![Smart Home](https://img.shields.io/badge/🏠_Smart_Home-Explore-39ff14?style=for-the-badge&labelColor=050510)](https://etrenzik.com/smart-home)

*© 2026 Etrenzik. All rights reserved.*

</div>
