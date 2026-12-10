# Roalla Business Enablement Group Website

A professional consulting website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Clean, professional design with brand colors (teal #00b4c5, gold #f5c518)
- **Responsive**: Fully responsive design that works on all devices
- **Contact Form**: Functional contact form with email notifications
- **Calendly Integration**: Scheduling buttons that open Calendly popup
- **Interactive Assessment**: Business health assessment tool
- **SEO Optimized**: Meta tags, structured data, and performance optimized

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Email**: Resend
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd RoallaWebsite
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
# Create .env.local file
cp .env.example .env.local
```

4. Configure email functionality (see EMAIL_SETUP.md)

5. Run the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Email Setup

The contact form sends emails to `sales@roalla.com` using Resend. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for detailed setup instructions.

### Quick Setup:

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add `RESEND_API_KEY=your_key_here` to `.env.local`
4. For Vercel: Add the environment variable in your Vercel dashboard

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Vercel
- Railway
- Netlify
- Render
- AWS Amplify

Only **RESEND_API_KEY** is required at runtime (for the contact form). No database is needed.

### Ask ROALLA

Public pages share a bilingual voice and text guide. Visitors can continue a conversation as they navigate in the same language. The guide links answers to approved service and policy pages.

Admins improve the guide at `/delivery/ask-roalla` (SSO, admin role only). Launch it from SSO Home with a tile pointing at `https://www.roalla.com/en/delivery/ask-roalla` (client `roalla`); unsigned visits bootstrap through app-sso like other delivery tools. The old `/hub/ask-roalla` path redirects there. That workspace edits reviewed bilingual sources and match phrases, reviews unresolved visitor questions, previews matching, and can request AI draft suggestions. Published answers still come only from human-reviewed copy. When Postgres is configured, knowledge is stored in `ask_roalla_*` tables and seeded from the bundled catalog in `src/lib/ask-roalla-seed.ts`. Without a database, the site falls back to that bundled catalog.

Unresolved questions may be stored without visitor identity (question text, language, page path) so admins can close knowledge gaps. Disable that with `ASK_ROALLA_MISS_LOGGING=false`.

The fictional service-call demo stays in the browser. Voice input uses the visitor's browser permission and speech service, and visitors review the transcript before sending it. When browser speech is missing or fails, a free "Speak on this device" option appears. It records from the system default microphone and transcribes in the browser with the open-source Whisper base model (about 80 MB, downloaded once and cached, no per-minute fees, audio not sent to a speech service). The ONNX Runtime files it needs are copied to `public/ort/` by `scripts/copy-ort-wasm.mjs` during `dev` and `build`. That folder is generated and git-ignored. The contact form receives the summary a visitor reviews and can edit. That summary is passed through temporary storage in the same browser tab.

For optional AI matching and admin draft assist, configure `ASK_ROALLA_GATEWAY_TOKEN` and `ASK_ROALLA_GATEWAY_MODEL` before building and at runtime. Use a dedicated, quota-limited ROALLA AI Gateway credential approved for public-site routing. Keep the token server-side. For unmatched questions, the gateway receives the latest question and approved topic identifiers. The page displays reviewed copy for the source or service selected by the gateway. The built-in answers and topic buttons also work without gateway credentials.

Analytics events record guide opens, recommendations, unresolved turns, resource clicks, demo outcomes and inquiry submissions. The guide's event payloads use page, language and approved topic identifiers.

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   │   └── contact/    # Contact form endpoint
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── About.tsx       # About section
│   ├── CalendlyButton.tsx # Scheduling button
│   ├── Contact.tsx     # Contact form
│   ├── Footer.tsx      # Footer
│   ├── Header.tsx      # Navigation
│   ├── Hero.tsx        # Hero section
│   ├── InteractiveAssessment.tsx # Assessment tool
│   ├── LoadingSkeleton.tsx # Loading states
│   └── Services.tsx    # Services section
├── lib/               # Utility functions
└── types/             # TypeScript types
```

## Customization

### Brand Colors

Update the brand colors in `tailwind.config.js`:

```js
colors: {
  primary: '#00b4c5',    // Teal
  'primary-dark': '#0099a8',
  'primary-light': '#33c3d1',
  'primary-lighter': '#e6f7f9',
  secondary: '#f5c518',  // Gold (design-system accent)
}
```

### Content

- Update business information in components
- Modify services in `Services.tsx`
- Update contact information in `Contact.tsx`
- Customize assessment questions in `InteractiveAssessment.tsx`

### Search and AI visibility measurement

- In Search Console, keep a 90-day baseline for the priority service pages. Review non-brand impressions, clicks and queries for English and French landing pages, with Canada as a separate segment.
- Use Keyword Planner to validate Canadian demand. Compare which landing pages appear for each query in Search Console before merging or renaming public routes.
- Compare organic visits with GA4 inquiry submissions. Review both the number and relevance of inquiries, and use GA4 event `visibility_service_inquiry` for clicks to the paid-service inquiry.
- Keep a repeatable English and French buyer-question set for AI search. Record the date, tool, whether ROALLA appears, the URL cited and any factual errors. Review the public `robots.txt` after CDN changes and verify crawler access separately from training preferences.

## Contact Information

- **Email**: sales@roalla.com
- **Phone**: 289-838-5868
- **Calendly**: https://calendly.com/roalla

## License

This project is private and proprietary to Roalla Business Enablement Group.
