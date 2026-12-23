import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://bindmcp.pages.dev',
  integrations: [
    starlight({
      title: 'BindMCP',
      description:
        'Web Standard-first TypeScript gateway for MCP, WebMCP, and MIT NANDA AgentFacts.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/SamuelAyibatarri/bindmcp',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Start Here',
          items: [
            { label: 'Getting Started', slug: 'docs/getting-started' },
            { label: 'Architecture', slug: 'docs/architecture' },
          ],
        },
        {
          label: 'Server Gateway',
          items: [
            { label: 'Server Adapters', slug: 'docs/server-adapters' },
            { label: 'MIT NANDA AgentFacts', slug: 'docs/nanda-agent-facts' },
            { label: 'Ed25519 Security & Crypto', slug: 'docs/security-crypto' },
            { label: 'Telemetry Hooks', slug: 'docs/telemetry' },
          ],
        },
        {
          label: 'Browser & Cross-Agent',
          items: [
            { label: 'Browser Adapter & WebMCP', slug: 'docs/browser-adapter' },
            { label: 'Outbound Remote Client', slug: 'docs/outbound-client' },
          ],
        },
        {
          label: 'Reference',
          items: [{ label: 'API Reference & Deploy', slug: 'docs/api-reference' }],
        },
      ],
    }),
  ],
})
