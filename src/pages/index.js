// src/pages/index.js
import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ParticleBackground from '../components/ParticleBackground';
import styles from './index.module.css';

// Try importing with error handling
let HomepageStructuredData = () => null; // Fallback component
try {
  // Only try to import if we're in a browser environment
  if (typeof window !== 'undefined') {
    HomepageStructuredData = require('../components/SEO/HomepageStructuredData').default;
  }
} catch (error) {
  console.warn('Failed to load HomepageStructuredData component:', error);
}

// Icon components
function DocumentIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );
}

function WebhookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  const links = [
    { title: translate({id: 'homepage.quickLink.firstTrade', message: "First Trade"}), link: '/guides/first-trade' },
    { title: translate({id: 'homepage.quickLink.webhookSetup', message: "Webhook Setup"}), link: '/guides/webhook-setup' },
    { title: translate({id: 'homepage.quickLink.strategyBuilder', message: "Strategy Builder"}), link: '/guides/strategy-builder' },
    { title: translate({id: 'homepage.quickLink.copyTrading', message: "Copy Trading"}), link: '/guides/copy-trading' },
    { title: translate({id: 'homepage.quickLink.faq', message: "FAQ"}), link: '/guides/faq' },
    { title: translate({id: 'homepage.quickLink.blog', message: "Blog"}), link: '/blog' },
  ];

  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <div className={styles.heroContent}>
          <Heading as="h1" className={styles.heroTitle}>
            <span className="gradient-text">{siteConfig.title}</span>
          </Heading>
          <p className={styles.heroTagline}>
            {translate({id: 'homepage.tagline', message: "Guides and reference for Atomik, the automated futures trading platform"})}
          </p>
          <p className={styles.heroIntro}>
            <Translate id="homepage.intro">Atomik is an automated futures trading platform. Build a strategy in plain English, backtest it, and run it automatically in your own broker account, or pick one from a marketplace where every strategy has a live record.</Translate>
          </p>

          <div className={styles.heroCtas}>
            <Link to="/intro" className={styles.heroPrimaryBtn}>
              <Translate id="homepage.cta.browseDocs">Browse the Docs</Translate> &rarr;
            </Link>
            <Link to="/guides/first-trade" className={styles.heroSecondaryBtn}>
              <Translate id="homepage.cta.firstTrade">First trade in 10 minutes</Translate>
            </Link>
          </div>

          <div className={styles.headerQuickLinks}>
            {links.map((link, idx) => (
              <Link
                key={idx}
                to={link.link}
                className={styles.headerQuickLink}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function StartHereSection() {
  const cards = [
    {
      title: translate({id: 'homepage.start.new.title', message: "New to Atomik?"}),
      text: translate({id: 'homepage.start.new.text', message: "Your first automated trade, on a paper account, in ten minutes."}),
      cta: translate({id: 'homepage.start.new.cta', message: "Start Here"}),
      link: '/guides/first-trade',
    },
    {
      title: translate({id: 'homepage.start.broker.title', message: "Connect a Broker"}),
      text: translate({id: 'homepage.start.broker.text', message: "Tradovate, TopstepX, Interactive Brokers — or the built-in paper account."}),
      cta: translate({id: 'homepage.start.broker.cta', message: "Connect"}),
      link: '/guides/broker-connection',
    },
    {
      title: translate({id: 'homepage.start.tradingview.title', message: "Wire Up TradingView"}),
      text: translate({id: 'homepage.start.tradingview.text', message: "Webhook URLs, payloads, exits, and partial exits."}),
      cta: translate({id: 'homepage.start.tradingview.cta', message: "Setup Guide"}),
      link: '/guides/webhook-setup',
    },
    {
      title: translate({id: 'homepage.start.ai.title', message: "Build with AI"}),
      text: translate({id: 'homepage.start.ai.text', message: "Describe a strategy; get validated, backtested Python."}),
      cta: translate({id: 'homepage.start.ai.cta', message: "Builder Guide"}),
      link: '/guides/strategy-builder',
    },
  ];

  return (
    <section className={styles.docsIntroSection}>
      <div className="container">
        <div className={styles.startGrid}>
          {cards.map((card, idx) => (
            <div key={idx} className={styles.startCard}>
              <h3 className={styles.startCardTitle}>{card.title}</h3>
              <p className={styles.startCardText}>{card.text}</p>
              <Link to={card.link} className={styles.startButton}>{card.cta} &rarr;</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DocCategory({ title, description, icon: Icon, links }) {
  return (
    <div className={styles.docCategory}>
      <div className={styles.docCategoryHeader}>
        <div className={styles.docCategoryIcon}>
          <Icon />
        </div>
        <h3 className={styles.docCategoryTitle}>{title}</h3>
      </div>
      <p className={styles.docCategoryDescription}>{description}</p>
      <ul className={styles.docCategoryLinks}>
        {links.map((link, index) => (
          <li key={index}>
            <Link to={link.url} className={styles.docCategoryLink}>
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DocsStructureSection() {
  const categories = [
    {
      title: translate({id: 'homepage.category.gettingStarted.title', message: "Getting Started"}),
      description: translate({id: 'homepage.category.gettingStarted.description', message: "Accounts, brokers, and your first automated trade"}),
      icon: DocumentIcon,
      links: [
        { title: translate({id: 'homepage.link.firstTrade', message: "Your First Automated Trade"}), url: '/guides/first-trade' },
        { title: translate({id: 'homepage.link.brokerConnection', message: "Broker Connection"}), url: '/guides/broker-connection' },
        { title: translate({id: 'homepage.link.paperTrading', message: "Paper Trading"}), url: '/guides/paper-trading' },
        { title: translate({id: 'homepage.link.propFirms', message: "Prop-Firm Accounts"}), url: '/guides/prop-firms' },
      ],
    },
    {
      title: translate({id: 'homepage.category.automation.title', message: "Automation"}),
      description: translate({id: 'homepage.category.automation.description', message: "Signals in, executions out"}),
      icon: WebhookIcon,
      links: [
        { title: translate({id: 'homepage.link.webhookSetup', message: "Webhook Setup"}), url: '/guides/webhook-setup' },
        { title: translate({id: 'homepage.link.tradingStrategies', message: "Trading Strategies"}), url: '/guides/trading-strategies' },
        { title: translate({id: 'homepage.link.copyTrading', message: "Copy Trading"}), url: '/guides/copy-trading' },
      ],
    },
    {
      title: translate({id: 'homepage.category.buildTest.title', message: "Build & Test"}),
      description: translate({id: 'homepage.category.buildTest.description', message: "From idea to validated, backtested strategy"}),
      icon: BuildIcon,
      links: [
        { title: translate({id: 'homepage.link.strategyBuilder', message: "AI Strategy Builder"}), url: '/guides/strategy-builder' },
        { title: translate({id: 'homepage.link.backtesting', message: "How Backtesting Works"}), url: '/guides/backtesting' },
        { title: translate({id: 'homepage.link.mcpConnector', message: "MCP Connector (Claude)"}), url: '/guides/mcp-connector' },
      ],
    },
    {
      title: translate({id: 'homepage.category.marketplaceAccount.title', message: "Marketplace & Account"}),
      description: translate({id: 'homepage.category.marketplaceAccount.description', message: "Strategies, plans, and keeping things secure"}),
      icon: AccountIcon,
      links: [
        { title: translate({id: 'homepage.link.marketplace', message: "Strategy Marketplace"}), url: '/guides/marketplace' },
        { title: translate({id: 'homepage.link.subscriptionPricing', message: "Subscription & Pricing"}), url: '/guides/subscription-pricing' },
        { title: translate({id: 'homepage.link.security', message: "Security"}), url: '/guides/security' },
        { title: translate({id: 'homepage.link.faq', message: "FAQ"}), url: '/guides/faq' },
      ],
    },
  ];

  return (
    <section className={styles.docsStructureSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}><Translate id="homepage.section.browseDocs">Browse the Docs</Translate></h2>
        <div className={styles.docCategoriesGrid}>
          {categories.map((category, index) => (
            <DocCategory key={index} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentUpdatesSection() {
  const updates = [
    {
      title: translate({id: 'homepage.update.marketplaceRecord', message: "New: How each marketplace strategy's record is kept"}),
      date: translate({id: 'homepage.update.date.oct2026', message: "October 2026"}),
      url: '/guides/marketplace#how-the-record-is-kept',
    },
    {
      title: translate({id: 'homepage.update.newGuides', message: "New: Strategy Builder, Backtesting, Paper Trading, Prop-Firm, and MCP Connector guides"}),
      date: translate({id: 'homepage.update.date.aug2026', message: "August 2026"}),
      url: '/guides/strategy-builder',
    },
    {
      title: translate({id: 'homepage.update.comparisons', message: "New: Atomik vs PickMyTrade, vs TradersPost, and the field — honest comparisons"}),
      date: translate({id: 'homepage.update.date.aug2026', message: "August 2026"}),
      url: 'https://www.atomiktrading.io/compare/atomik-vs-pickmytrade',
    },
    {
      title: translate({id: 'homepage.update.firstTradeRewrite', message: "Rewritten: First Automated Trade — real UI, real screenshots, paper-first"}),
      date: translate({id: 'homepage.update.date.aug2026', message: "August 2026"}),
      url: '/guides/first-trade',
    },
  ];

  return (
    <section className={styles.recentUpdatesSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}><Translate id="homepage.section.recentUpdates">Recent Documentation Updates</Translate></h2>
        <div className={styles.updatesContainer}>
          {updates.map((update, index) => (
            <div key={index} className={styles.updateItem}>
              <div className={styles.updateMeta}>
                <ClockIcon />
                <span className={styles.updateDate}>{update.date}</span>
              </div>
              <Link to={update.url} className={styles.updateTitle}>
                {update.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  // Check if HomepageStructuredData is a valid component
  const hasStructuredData = typeof HomepageStructuredData === 'function';

  return (
    <Layout
      title={`${siteConfig.title} — ${translate({id: 'homepage.meta.titleSuffix', message: 'Trading Automation Documentation'})}`}
      description={translate({id: 'homepage.meta.description', message: "Documentation for the Atomik Trading platform: webhook execution, broker connections, AI strategy building, backtesting, paper trading, copy trading, and the strategy marketplace."})}>
      {/* Only render if it's a valid component */}
      {hasStructuredData && <HomepageStructuredData />}
      <div className={styles.homeContainer}>
        <ParticleBackground />
        <div className={styles.pageContent}>
          <HomepageHeader />
          <main className={styles.homeMain}>
            <StartHereSection />
            <DocsStructureSection />
            <RecentUpdatesSection />
          </main>
        </div>
      </div>
    </Layout>
  );
}
