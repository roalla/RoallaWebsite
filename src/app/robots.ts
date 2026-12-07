import { MetadataRoute } from 'next'

const privatePaths = ['/private/', '/hub/', '/auth/', '/delivery/', '/en/hub/', '/fr/hub/', '/en/private/', '/fr/private/', '/en/auth/', '/fr/auth/', '/en/delivery/', '/fr/delivery/']

const searchAgents = [
  'ChatGPT-User',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'YouBot',
  'DuckAssistBot',
]

// Keep the application's directives consistent with Cloudflare's live managed rules.
const restrictedAgents = [
  'GPTBot',
  'Google-Extended',
  'GoogleOther',
  'anthropic-ai',
  'ClaudeBot',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'cohere-ai',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privatePaths,
      },
      ...searchAgents.map((userAgent) => ({ userAgent, allow: '/', disallow: privatePaths })),
      ...restrictedAgents.map((userAgent) => ({ userAgent, disallow: '/' })),
    ],
    sitemap: 'https://www.roalla.com/sitemap.xml',
    host: 'https://www.roalla.com',
  }
}

// Agents and crawlers: also fetch https://www.roalla.com/llms.txt for public guidance.
