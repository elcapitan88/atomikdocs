---
sidebar_position: 9
title: "FAQ"
description: "Frequently asked questions about Atomik, the automated futures trading platform: what it is, paper trading, NinjaTrader, VPS, the money-back guarantee, webhooks, broker connections, and billing."
keywords: ["Atomik FAQ", "what is Atomik", "automated futures trading platform", "automate NinjaTrader", "paper trade strategy", "trading bot VPS", "money-back guarantee", "webhook help", "broker connection help"]
---

# Frequently Asked Questions

## Account & Getting Started

### What is Atomik?

Atomik is an automated futures trading platform. Build a strategy in plain English, backtest it, and run it automatically in your own broker account, or pick one from a marketplace where every strategy has a live record. It's made by Atomik Trading Inc. Plans are Builder ($49 a month), Pro ($129) and Elite ($349). See [Subscription & Pricing](./subscription-pricing).

### Do I need a VPS or to leave my computer on?

No. Strategies run on Atomik's servers, and orders are placed from there at your broker, so nothing runs on your computer. You can close your laptop and your strategies keep running.

### Can I paper trade a strategy before going live?

Yes. Every plan includes a paper account with simulated money and real market prices. Activate a strategy on the paper account first, watch how it trades, then switch it to a live account when you're ready. See [Paper Trading](./paper-trading).

### How do I create an account?

Choose a plan on the [pricing page](https://atomiktrading.io/pricing) and complete checkout; your account is activated right away. Every plan includes a paper account.

Buying a creator's strategy without a plan? You make your login on the way to paying: see [Do I need a plan to run a marketplace strategy?](#do-i-need-a-plan-to-run-a-marketplace-strategy)

### Can I try Atomik before I pay?

There's no free plan and no trial. Instead, every plan (Builder, Pro, Elite) is **full access from day one with a 7-day money-back guarantee**: within 7 days of your first payment, refund it from **Settings → Billing**, or email [support@atomiktrading.io](mailto:support@atomiktrading.io). Every plan includes a paper account, with simulated money and real market prices, so you can test before you trade a live account.

### Builder or Pro?

Builder automates your own signals: strategies you build with AI and signals you send from TradingView or anywhere else. Pro adds strategies with a live record you can check, from the marketplace. See [Subscription & Pricing](./subscription-pricing).

### What brokers do you support?

- **Tradovate and NinjaTrader** — Futures (ES, NQ, MNQ, MES, etc.). NinjaTrader owns Tradovate, and NinjaTrader accounts use the same login. The most-used connection on Atomik, and the route in for many prop/funded accounts
- **Atomik Paper** — built-in simulated account, no broker needed
- **TopstepX** — Funded futures accounts (API key). Your firm's rules on automated trading are between you and the firm, so check them before you switch anything on
- **Interactive Brokers** — Futures (IB username and password), on the Pro and Elite plans

See the [Broker Connection Guide](./broker-connection) for setup instructions.

### Can I use Atomik with a demo/paper trading account?

Yes, two ways: the built-in **Atomik Paper** account ($100k virtual funds, one click, no broker — see [Paper Trading](./paper-trading)), or Tradovate's **Demo** environment when connecting Tradovate. We strongly recommend testing on paper before going live.

### Can Atomik work with my prop firm / funded account?

If your funded account comes with a Tradovate login — as many futures prop programs provide — it connects like any Tradovate account. TopstepX accounts connect directly with an API key. See [Prop-Firm Accounts](./prop-firms).

## Webhooks

### My webhook fires but no trade executes. What's wrong?

Check these in order:

1. **Webhook logs** — Go to your webhook's Logs tab to see if the request arrived and any error messages
2. **Secret key** — Verify the secret in your TradingView URL matches the webhook secret
3. **Activated strategy** — Confirm a strategy is active and linked to a broker account for this webhook
4. **Broker connection** — Ensure the linked broker account is connected and active
5. **Subscription status** — Your subscription must be active

### I'm getting duplicate trades. How do I fix this?

Atomik has a 1-second idempotency window that prevents most duplicates. If you're still seeing them:

- Set TradingView alerts to **"Once Per Bar Close"** instead of "Every Tick"
- Check that you don't have multiple alerts pointing to the same webhook
- Review your Pine Script for conditions that might fire multiple times per bar

### What payload format does the webhook expect?

```json
{
  "action": "BUY",
  "comment": "EXIT_50"
}
```

- `action` (required): `"BUY"` or `"SELL"`
- `comment` (optional): Exit type like `EXIT_50`, `EXIT_25`, `EXIT_FINAL`, or `ENTRY`

See the [Webhook Setup Guide](./webhook-setup) for full payload documentation.

### What are the rate limits?

Webhooks allow **10 requests per second**. Exceeding this returns `429 Too Many Requests`.

### Can I use webhooks from sources other than TradingView?

Yes. Any system that can send an HTTP POST request with a JSON body can trigger an Atomik webhook. This includes custom scripts, other trading platforms, and automation tools like Zapier.

## Broker Connections

### Can I automate NinjaTrader?

Yes, your NinjaTrader account. NinjaTrader owns Tradovate, and NinjaTrader accounts use the same login, so you connect it through the Tradovate connection (see the [Broker Connection Guide](./broker-connection#connecting-tradovate-recommended)) and Atomik places your strategy's orders in it from Atomik's servers. Atomik doesn't run inside the NinjaTrader desktop program. If you already have a NinjaScript strategy, it can send its signals to Atomik by [webhook](./webhook-setup), and Atomik places the orders. More on [NinjaTrader automation](https://atomiktrading.io/ninjatrader-automation).

### My broker connection keeps disconnecting.

For Tradovate: The Token Refresh Service automatically keeps connections alive. If it still disconnects, try:
1. Disconnect the account in Settings
2. Clear browser cookies
3. Reconnect via OAuth

For TopstepX: check that your API key hasn't been revoked and your TopstepX API access is still active.

### Can Atomik withdraw funds from my broker account?

No. Atomik's broker access is limited to the **trading** scope — it can place/cancel orders and read balances/positions. It cannot transfer funds, change settings, or access other accounts.

### I hit my account limit. What do I do?

Either disconnect an unused account or upgrade your plan:
- Builder: 3 accounts
- Pro: 10 accounts
- Elite: 25 accounts

Without a plan, the strategies you buy run on up to 2 live accounts and 1 paper account in total.

## Strategies & Trading

### What's an "activated strategy"?

An activated strategy links a signal source (webhook or marketplace subscription) to a specific broker account. When a signal arrives, Atomik executes the trade on that account using the configured position size.

### How do partial exits work?

Use the `comment` field in your webhook payload:
- `EXIT_50` — Close 50% of your position
- `EXIT_25` — Close 25%
- `EXIT_FINAL` — Close 100%

Quantities round up (e.g., `EXIT_50` on 7 contracts = exits 4).

### Can I run the same strategy on multiple accounts?

Yes — this is [copy trading](./copy-trading). Activate the same webhook on multiple broker accounts, and signals execute on all of them. The leader account trades first; followers batch in 100ms windows.

## Marketplace

### How do I subscribe to a marketplace strategy?

Open the strategy's record on the [Marketplace](https://atomiktrading.io/marketplace) and click **Subscribe**; a paid strategy goes through checkout first. Then link the strategy to the account it should trade in **Strategies**, your paper account or a live one.

### Do I need a plan to run a marketplace strategy?

It depends on the strategy's price:

- **Monthly or yearly, from $29 a month or $290 a year:** no plan needed. You pay the creator's price and can run it on up to 2 live Tradovate or NinjaTrader accounts, plus a paper account
- **Monthly or yearly, below that:** any plan
- **Free or one-time:** Pro or Elite

See [Running a strategy without a plan](./marketplace#without-a-plan).

### Can I get a refund on a marketplace strategy?

That's up to the strategy's creator, who sells it and pays any refund. Atomik's 7-day money-back guarantee covers Atomik plans, not strategies. See [Cancelling and refunds](./marketplace#cancelling-and-refunds).

### Where do the marketplace numbers come from?

From each strategy's own live signals, recorded when the signal fires, at the signal price. Not from a backtest, and not from subscribers' broker fills. Each record follows one fixed market, at 1 contract and before fees and slippage, and losing trades and losing weeks stay on it. Details in [How the record is kept](./marketplace#how-the-record-is-kept).

### How do I sell my strategy?

Pro and Elite members can sell on the marketplace. On Builder, or without a plan, [apply to sell](https://atomiktrading.io/sell): an approved creator account is free. Then:
1. Go to **Settings > Creator > Strategies** and add your strategy
2. Run it on paper to build its record
3. List it for free, or set up payouts and charge a price

See the [Marketplace Guide](./marketplace) for full details.

### What fee does Atomik take from creators?

20% of each sale, the same for every creator. You keep 80%. Whop, our payment provider, can charge its own fees.

## Billing & Subscriptions

### How do I upgrade or downgrade my plan?

Go to **Settings > Billing > Change plan**. A bigger plan starts as soon as you pay for it, at its full price, and time left on your old plan isn't refunded or credited. A smaller plan starts when the time you've already paid for ends. See [Upgrade or downgrade](./subscription-pricing#upgrade-or-downgrade).

### What happens if my payment fails?

You get a grace period with full access while we retry. If unresolved, you'll receive warning emails, and eventually your account is suspended. Update your payment method in Settings to restore access immediately.

### Does Atomik have a money-back guarantee?

Yes. Every plan has a **7-day money-back guarantee** on your first payment, once per member. There's no free plan and no trial, so this is how you can try it: see [Can I get a refund?](#can-i-get-a-refund) for how to claim it.

### Can I get a refund?

Every plan has a **7-day money-back guarantee** on your first payment: within 7 days of it, refund it from **Settings → Billing**, or email [support@atomiktrading.io](mailto:support@atomiktrading.io). For billing problems outside that window (duplicate charges, errors), contact support and we'll make it right.

Strategies you buy on the marketplace aren't covered: see [Can I get a refund on a marketplace strategy?](#can-i-get-a-refund-on-a-marketplace-strategy)

### Do yearly plans auto-renew?

Yes. Cancel anytime before renewal through the billing portal.

## Security

### How is my data protected?

- Broker OAuth tokens are stored encrypted
- All communication uses HTTPS/TLS
- Webhook secrets are hashed after initial display
- JWT access tokens expire after 90 minutes

### What should I do if my account is compromised?

1. Change your password immediately
2. Delete or regenerate all webhook secrets
3. Disconnect all broker accounts
4. Enable 2FA
5. Contact [support@atomiktrading.io](mailto:support@atomiktrading.io)

See the [Security Guide](./security) for full details.

## Strategy Builder & AI

### Can Atomik write a trading strategy for me?

Yes — the [Strategy Builder](./strategy-builder) turns a plain-English description into working Python strategy code, validates it, and backtests it against up to two years of real market data. Building costs 3 AI credits, adjustments cost 1, and questions about your strategy cost nothing.

### Can I use Claude or another AI assistant with Atomik?

Yes. Atomik has an [MCP connector](./mcp-connector) — connect it to Claude and your AI can write, validate, backtest, and save Atomik strategies directly from a chat, using your account's quotas. Going live always happens in the Atomik app, never from chat.

### Can I run my own Python strategy on Atomik?

Yes — choose **Engine Strategy** in the dashboard's Create flow, or write it in the [Strategy Builder](./strategy-builder). Your code is validated in the same sandbox the live engine runs, backtested, and can then be activated on a paper or live account. See [Trading Strategies](./trading-strategies).

## Still Need Help?

- Browse the other [guides](/intro) in this documentation
- Email [support@atomiktrading.io](mailto:support@atomiktrading.io)
