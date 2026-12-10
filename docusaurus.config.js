// docusaurus.config.js
const config = {
  title: 'Atomik Docs',
  tagline: 'Guides and reference for Atomik, the automated futures trading platform',
  favicon: 'img/favicon.png',
  
  url: 'https://docs.atomiktrading.io',
  baseUrl: '/',
  
  // GitHub pages deployment config
  organizationName: 'atomiktrading',
  projectName: 'docs',
  
  // SEO settings remain the same
  trailingSlash: false,
  noIndex: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  onDuplicateRoutes: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  
  // Spanish lives at /es/... (docs translated in i18n/es/; the blog stays English in both locales).
  // `docusaurus build` builds every locale listed here, so pages.yml needs no change.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en',
      },
      es: {
        label: 'Español',
        htmlLang: 'es',
      },
    },
  },
  
  // Update URLs in metadata
  headTags: [
    // Standard meta tags stay the same
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: 'trading automation, automated trading documentation, trading platform guides, webhook trading, copy trading, prop trading, TradingView integration, trading tutorials',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'AtomikTrading',
      },
    },
    // Favicon links
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/apple-touch-icon.png',
        sizes: '180x180',
      },
    },
    // Comprehensive structured data for documentation, tutorials, and blog
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': 'https://docs.atomiktrading.io#website',
            'name': 'Atomik Trading Documentation & Learning Center',
            'url': 'https://docs.atomiktrading.io',
            'description': 'Complete documentation, tutorials, and guides for trading automation',
            'publisher': {
              '@type': 'Organization',
              'name': 'Atomik Trading'
            },
            'potentialAction': {
              '@type': 'SearchAction',
              'target': 'https://docs.atomiktrading.io/search?q={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@type': 'LearningResource',
            '@id': 'https://docs.atomiktrading.io#learning-resource',
            'name': 'Trading Automation Learning Center',
            'description': 'Comprehensive tutorials and guides for learning trading automation',
            'educationalLevel': ['Beginner', 'Intermediate', 'Advanced'],
            'teaches': [
              'Trading Automation',
              'TradingView Integration', 
              'Webhook Configuration',
              'Risk Management',
              'Prop Trading Strategies'
            ],
            'learningResourceType': ['Tutorial', 'Documentation', 'Guide'],
            'provider': {
              '@type': 'Organization',
              'name': 'Atomik Trading',
              'url': 'https://atomiktrading.io'
            }
          },
          {
            '@type': 'TechArticle',
            '@id': 'https://docs.atomiktrading.io#documentation',
            'name': 'Atomik Trading Platform Documentation',
            'description': 'Technical documentation and API reference for the Atomik Trading platform',
            'about': {
              '@type': 'SoftwareApplication',
              'name': 'Atomik Trading Platform'
            },
            'audience': {
              '@type': 'Audience',
              'audienceType': ['Developers', 'Traders', 'Financial Professionals']
            }
          }
        ]
      }),
    },
  ],
  
  themeConfig: {
    // Update social media metadata URLs
    metadata: [
      {property: 'og:type', content: 'website'},
      {property: 'og:title', content: 'Atomik Docs — Trading Automation Documentation'},
      {property: 'og:description', content: 'Guides and reference for Atomik, the automated futures trading platform: the AI strategy builder, backtesting, broker connections, TradingView webhooks, copy trading, the strategy marketplace, and pricing.'},
      {property: 'og:image', content: 'https://docs.atomiktrading.io/img/social-card.png'},
      {property: 'twitter:card', content: 'summary_large_image'},
      {property: 'twitter:site', content: '@atomiktrades'},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    // The navbar config stays the same
    navbar: {
      title: '',
      hideOnScroll: false,
      logo: {
        alt: 'AtomikTrading Logo',
        src: 'img/atomik-logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://atomiktrading.io/marketplace',
          label: 'Marketplace',
          position: 'right',
          className: 'navbar-app-link',
        },
        {
          href: 'https://atomiktrading.io/pricing',
          label: 'Pricing',
          position: 'right',
          className: 'navbar-app-link',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://atomiktrading.io',
          label: 'Launch App',
          position: 'right',
          className: 'navbar-cta-button',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Introduction',
              to: '/intro',
            },
            {
              label: 'First Trade Guide',
              to: '/guides/first-trade',
            },
            {
              label: 'Broker Setup',
              to: '/guides/broker-connection',
            },
            {
              label: 'Webhook Setup',
              to: '/guides/webhook-setup',
            },
            {
              label: 'Marketplace',
              to: '/guides/marketplace',
            },
            {
              label: 'FAQ',
              to: '/guides/faq',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'X (Twitter)',
              href: 'https://x.com/atomiktrades',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@AtomikTrading',
            },
            {
              label: 'TikTok',
              href: 'https://www.tiktok.com/@atomiktrading',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AtomikTrading.`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.dracula,
    },
  },
  
  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'es'],
        indexBlog: true,
        indexDocs: true,
        docsRouteBasePath: '/',
      },
    ],
  ],
  
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '', // Change this to empty string
          // Freshness signal for readers, crawlers, and LLMs alike.
          // Needs .git in the build context (it is — no .dockerignore).
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
        },
        // Without this, src/css/custom.css is never bundled at all — the
        // site silently runs on Docusaurus defaults (discovered 2026-08-19:
        // every brand override in that file had been dead weight forever).
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        // Google Analytics 4, the SAME property as the main site ("Atomik Website", 469159358; the
        // G- id is the one inside the main site's GTM container GTM-KF3PNRZG). Added 2026-11-13 so
        // visitors to the blog and guides, including those sent by ChatGPT, Claude and Google's AI
        // answers, get counted. Reports tell the two sites apart by hostName; the ops connector
        // counts homepage traffic on the main site only (atomik-ops-mcp ga4.MAIN_HOSTS).
        // anonymizeIP matches the privacy policy ("IP address (anonymized)").
        gtag: {
          trackingID: 'G-XJMNQ4F6PJ',
          anonymizeIP: true,
        },
        // <lastmod> = each page's last git commit (needs the full clone in pages.yml). Bing and Google use it to
        // decide what to recrawl, and scripts/indexnow.py uses it to ping Bing about changed pages only.
        sitemap: {
          lastmod: 'date',
          // Thin pages, noindexed by src/theme/Root.js (keep the two in sync). `/x/**` also matches `/x`.
          // /es/blog/** is the English blog again under the Spanish locale (posts aren't translated), so
          // it stays out of the Spanish sitemap and out of Google too.
          ignorePatterns: [
            '/blog/tags/**', '/blog/authors/**', '/blog/page/**', '/search',
            '/es/blog/**', '/es/search',
          ],
        },
      },
    ],
  ],
};

module.exports = config;