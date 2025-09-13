# Tea or Botched

A blunt binary decider that judges your thoughts and images as either "tea" (delightful) or "botched" (trash).

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your API key:**
   - Get a Google AI Studio API key from [makersuite.google.com](https://makersuite.google.com/app/apikey)
   - Copy `.env.example` to `.env.local`
   - Add your API key to `.env.local`

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy:**
   - Import project to [Vercel](https://vercel.com)
   - Add `GOOGLE_API_KEY` in Settings → Environment Variables
   - Deploy

3. **Custom domain:**
   - Go to Vercel → Domains
   - Add `teaorbotched.com`
   - Follow DNS instructions (CNAME/A records)

## Features

- **Text input** (160 char limit) with mobile-friendly textarea
- **Image upload** with camera capture on mobile devices
- **Gemini 1.5 Flash** integration for binary judgments
- **Clean UI** with gradient backgrounds and smooth animations
- **Mobile optimized** with responsive design
- **Edge runtime** for fast response times

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Google Generative AI (Gemini)
- Edge runtime
- No external CSS framework (vanilla styles)

## How It Works

1. User submits text, image, or both
2. Server sends to Gemini 1.5 Flash with strict system prompt
3. AI returns binary judgment: "tea" or "botched"
4. UI displays verdict with appropriate styling and emoji

The system prompt ensures consistent binary outputs and handles edge cases by defaulting to "botched" for ambiguous responses.
