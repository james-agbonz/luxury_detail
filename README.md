# Luxury Detailing Services Website

A premium, bilingual (EN/FR) website for a luxury service business offering home cleaning, office cleaning, car detailing, and seasonal tire changes.

## ✨ Features

- 🌐 **Bilingual Support**: Seamless EN/FR language switching with next-intl
- 🎨 **Luxury Design**: Inspired by Lustra Aviation's elegant, minimal aesthetic
- 📱 **Mobile-First**: Fully responsive design optimized for all devices
- ✨ **Smooth Animations**: Framer Motion-powered luxury animations (0.8s-1.2s durations)
- 📋 **Multi-Step Booking**: Custom estimate request flow with validation
- 💬 **FAQ Bot**: Simple assistant for common questions
- 🔔 **Slack Integration**: Instant booking notifications via webhooks

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **i18n**: next-intl
- **Form Validation**: Zod + React Hook Form
- **Notifications**: Slack Webhooks

## 📦 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and add your Slack webhook URL:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add:
```
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

Get your Slack webhook URL from: https://api.slack.com/messaging/webhooks

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/fr](http://localhost:3000/fr)

## 🏗️ Project Structure

```
luxury-detailing/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── layout.tsx         # Locale-specific layout
│   │   ├── page.tsx           # Homepage
│   │   └── booking/           # Booking page
│   ├── api/booking/           # Booking API (Slack webhook)
│   └── globals.css            # Global styles + Lustra design tokens
├── components/                # React components
│   ├── HeroSlider.tsx         # Full-screen hero with service slider
│   ├── ServiceCards.tsx       # Service cards with animations
│   ├── HowItWorks.tsx         # Process explanation
│   ├── Locations.tsx          # Service areas
│   ├── EmailCapture.tsx       # Newsletter signup
│   ├── Footer.tsx             # Footer
│   ├── BookingForm.tsx        # Multi-step estimate request form
│   ├── LanguageToggle.tsx     # EN/FR switcher
│   └── AssistantBot.tsx       # FAQ chatbot
├── lib/                       # Utilities and schemas
│   ├── bookingSchema.ts       # Zod validation schema
│   └── faq.ts                 # FAQ data for bot
├── messages/                  # i18n translations
│   ├── en.json                # English copy
│   └── fr.json                # French copy
├── i18n.ts                    # next-intl configuration
└── middleware.ts              # Locale routing
```

## 🎨 Design System

### Colors
- **Primary Dark**: `#050607` (near black backgrounds)
- **Text Primary**: `#19213d` (dark blue-grey)
- **Accent Red**: `#ff2d46`
- **Accent Blue**: `#1777e7`

### Typography
- **Font Family**: Inter
- **Letter Spacing**: -0.02em (tight tracking)
- **Font Weights**: 300 (light), 400 (regular), 700 (bold)

### Spacing
- **Section Padding**: `py-32` (128px vertical)
- **Max Width**: `max-w-7xl` (1280px)
- **Card Gap**: `gap-12` (48px)

### Animations (Framer Motion)
- **Duration**: 0.8s - 1.2s
- **Easing**: `[0.25, 0.1, 0.25, 1]` (custom easeOut)
- **Stagger**: 0.1s - 0.2s delays between elements

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable: `SLACK_WEBHOOK_URL`
4. Deploy!

Or use the Vercel CLI:

```bash
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Customization

### Add/Edit Services

Edit `messages/en.json` and `messages/fr.json` to update service names and descriptions.

### Modify FAQ Bot

Edit `lib/faq.ts` to add or modify FAQ questions and answers for both languages.

### Change Design Colors

Update CSS variables in `app/globals.css` under the `:root` selector.

## 📄 License

© 2026 Luxury Detailing Services. All rights reserved.

---

*Built with [Claude Code](https://claude.com/claude-code)*
