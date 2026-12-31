// Only retired Nextra document routes with verified canonical equivalents.
export const mirrorHost = 'rg-handbook-nextra.vercel.app';
export const canonicalHost = 'https://handbook.raidguild.org';
export const legacyDocumentRoutes = [
  '/dao-operations', '/dao-operations/dao-roles', '/dao-operations/dao-tokens',
  '/dao-operations/design-system', '/dao-operations/rips',
  '/discord/bots', '/discord/etiquette', '/discord/meetings',
  '/discord/navigation', '/discord/onboarding',
  '/escrow/create-an-escrow', '/escrow/funding-an-escrow',
  '/escrow/intro-to-smartinvoice',
  '/membership/become-a-member', '/membership/become-an-apprentice',
  '/membership/champion-a-member', '/membership/join-the-guild',
  '/membership/raid-guild-shares', '/membership/skills-roles',
  '/overview/code-of-conduct', '/overview/intro', '/overview/social-media',
  '/overview/what-is-raidguild', '/raids/cleric-sop', '/raids/getting-paid',
  '/raids/intro-to-raiding', '/raids/raiding-on-optimism-chain',
  '/resources/glossary', '/resources/learn-about-web3'
];

export function mirrorRedirects() {
  return [
    { source: '/', destination: canonicalHost + '/', permanent: true },
    ...legacyDocumentRoutes.map(source => ({
      source, destination: canonicalHost + '/docs' + source, permanent: true
    }))
  ].map(rule => ({ ...rule, has: [{ type: 'host', value: mirrorHost }] }));
}

export function mirrorHeaders() {
  // Unknown routes remain available for review, but must not be indexed.
  // Assets are neither redirected nor removed.
  return [{
    source: '/:path*',
    has: [{ type: 'host', value: mirrorHost }],
    headers: [{ key: 'X-Robots-Tag', value: 'noindex' }]
  }];
}
