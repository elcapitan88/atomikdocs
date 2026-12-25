---
sidebar_position: 6
title: "Strategy Marketplace"
description: "Browse, subscribe to, and sell trading strategies on the Atomik Trading marketplace, and how each strategy's record is kept."
keywords: ["strategy marketplace", "buy trading strategy", "sell trading strategy", "creator monetization", "strategy track record"]
---

# Strategy Marketplace

The Atomik Marketplace is where you pick a strategy to run in a futures account in your name, and where creators list strategies for others to run. With a Pro or Elite plan you can run any of them. A strategy with a monthly or yearly price can also be bought on its own, [without an Atomik plan](#without-a-plan).

Each strategy has one record, with every trade on it. The record comes from the strategy's own live signals, not from a backtest and not from anything a creator uploads. [How the record is kept](#how-the-record-is-kept) explains exactly what it counts.

![The Atomik marketplace: strategies and their records](/img/screenshots/marketplace.png)

## For Subscribers

### Browsing Strategies

1. Go to the [Marketplace](https://atomiktrading.io/marketplace). You don't need an account to look.
2. Browse the rows at the top (**Steadiest right now**, one row per market, **Building a record**), or use **All strategies** to filter by market, how often it trades, and price, sorted steadiest first, smallest drawdown, longest record, or newest
3. Open a strategy to see its full record: weeks up, net result, worst stretch, trades, win rate, typical hold, and price

### Who can run marketplace strategies

Anyone can browse the marketplace and read every record. Who can run a strategy depends on its price:

| The strategy's price | No plan | Builder | Pro or Elite |
|---|---|---|---|
| Monthly or yearly, from $29 a month or $290 a year | Yes | Yes | Yes |
| Monthly or yearly, below that | No | Yes | Yes |
| One-time | No | No | Yes |
| Free | No | No | Yes |

You pay the creator's price for a paid strategy on every plan, Pro and Elite included.

If you see **Run it on Pro** instead of **Subscribe**, that strategy needs a Pro or Elite plan, or its creator hasn't finished setting up payments yet.

### Running a strategy without a plan {#without-a-plan}

You pay the creator's price and nothing extra to Atomik. For as long as you pay for a strategy, you can:

- Run the strategies you bought, and choose the account and size for each one
- Connect up to **2 live accounts** (Tradovate or NinjaTrader), plus **1 paper account**. That's the total, however many strategies you buy
- Have up to 10 strategies running at once
- See your positions and trade history, set risk limits, close a position and cancel an order

ARIA, building and backtesting your own strategies, webhooks, copy trading, manual orders, TopstepX and Interactive Brokers need a [plan](./subscription-pricing). You'll see them in your dashboard with a **See plans** link.

To start:

1. Open the strategy's record and click **Subscribe**
2. Create your login with your email or Google
3. Pay on Whop, our payment provider
4. In your dashboard, connect your Tradovate or NinjaTrader account, or start on your paper account
5. Pick the strategy, the account and the size, then switch it on

### Running a Strategy on Paper First

Every plan includes a paper account, with simulated money and real market prices, and so does buying a strategy without a plan. Link the strategy to your paper account first and watch how it trades before you point it at a live account. You can read every trade on a strategy's record before you pay for it.

### Subscribing to a Strategy

1. Open the strategy's record and click **Subscribe**
2. **Paid strategies**: complete checkout, and the strategy is added to your account. Free ones are added right away
3. In the dashboard's **Strategies** panel, link the strategy to the account it should trade and set the quantity

Once it's linked and switched on, the strategy you chose trades that account on its own. You don't need to watch it.

### Managing Subscriptions

View and manage your marketplace subscriptions in **Strategies**:

- **Activate/Deactivate**: Toggle execution on or off without unsubscribing
- **Change broker account**: Switch which account executes the strategy
- **Unsubscribe**: Stop receiving signals entirely

For a strategy you pay for, cancel in **Settings > Billing**.

### Cancelling and refunds {#cancelling-and-refunds}

**Cancelling.** Monthly and yearly prices renew until you cancel. Cancel any time in **Settings > Billing**: you keep the strategy until the end of the period you've paid for, then it switches off.

**Refunds.** You buy a paid strategy from its creator, who decides on refunds and pays them. Atomik's 7-day money-back guarantee covers Atomik plans, not strategies. Ask the creator for a refund. If you can't reach them, email [support@atomiktrading.io](mailto:support@atomiktrading.io) and we'll pass your request on. A full refund ends your access to the strategy right away.

**Failed payments.** If a renewal fails, Whop tries again. If it still isn't paid, the strategy switches off.

**Open trades.** When a strategy switches off, a trade that's already open isn't closed for you. Sign in to close it, or close it at your broker.

### Tier Requirements

| Action | Required Tier |
|--------|--------------|
| Browse marketplace | Anyone — no account needed |
| Run a strategy priced monthly or yearly | None from $29 a month or $290 a year; any plan below that |
| Run a free or one-time priced strategy | Pro or Elite |
| Sell strategies | Pro or Elite, or an approved creator account (free) |

## For Creators

### Publishing a Strategy

To sell strategies on the marketplace, you need:

1. **A Pro or Elite plan, or creator approval.** No plan, or on Builder? [Apply to sell](https://atomiktrading.io/sell). Once we approve you, a creator account is free.
2. **Payouts, if you charge.** You connect your own Whop payout account in **Settings > Creator > Earnings & payouts**. Whop checks your identity, which can take from minutes to a few days. Nobody can buy your strategy until that's done. Free listings don't need it.

A free creator account covers your own strategies on paper accounts, with up to 3 TradingView webhooks and 3 strategies running at once. Trading a real account, ARIA and backtests need a plan.

**Publishing:**

1. Open **Settings > Creator > Strategies** and choose **Add a strategy**: TradingView alerts, Python, or Pine Script
2. Choose **Run on paper** to start building its record
3. Open the strategy's menu and list it on the marketplace:
   - **Name and description** — what the strategy does, what it trades, and the risk
   - **Price** — free, monthly, yearly, or one-time (from $9.99)
4. Choose **List it** — your strategy appears in the [marketplace](https://atomiktrading.io/marketplace), and its record builds from its live signals

**Your record comes from your strategy's live signals.** Each trade is recorded when the signal fires, at the signal price. You can't upload results, and losing trades stay on the record. A free strategy with a steady record is the best sales page a paid one can have. The rules are in [How the record is kept](#how-the-record-is-kept).

### Pricing Your Strategy

You set the price. **You keep 80% of each sale; Atomik's fee is 20%**, the same for every creator. Whop, our payment provider, can charge its own fees.

**Example:** on a $29/month sale, Atomik's fee is $5.80 and $23.20 is yours, before any Whop fees.

**Who can buy at your price:** from $29 a month (or $290 a year), anyone can buy, with or without an Atomik plan. Below that, only members on a plan can. Free and one-time prices are for Pro and Elite members.

A new price applies to new buyers. People who already bought keep theirs.

### Refunding a Buyer {#refunding-a-buyer}

Refunds are your decision, and buyers are told so before they pay. Open **Settings > Creator > Earnings & payouts**, find the buyer and choose **Refund**. Their latest payment goes back in full from your Whop balance, and they lose the strategy right away.

### Managing Your Strategies

In **Settings > Creator**, you can:

- View subscriber counts and earnings
- Update pricing and descriptions
- Enable/disable listings
- Track payout history

## How the Record Is Kept

Every strategy on the marketplace has one record, kept the same way for all of them:

- **From the strategy's own live signals.** Each trade is recorded when the strategy signals, at the signal price. It is not a backtest, and it is not built from subscribers' broker fills.
- **One market per strategy.** The record follows one fixed market: the one the strategy has traded most. It is picked once and never switched to whichever market looks best. A creator can declare a market instead; it counts from the declaration forward, and nothing from before is added in.
- **At 1 contract, before fees and slippage.** Real fills can differ from the record.
- **Rows that can't be real trades are left out:** a row marked as a backfill, a fixed stop-loss that closed in profit, or a hold that couldn't have happened.
- **Losing trades and losing weeks stay.** Weeks up come first, the net result in dollars sits underneath, and the worst stretch is always shown.
- **Ranking takes time.** A strategy is ranked (**Steadiest**) only once it has 8 weeks and 20 trades on the record and is up overall. Newer strategies still show their numbers, tagged **Building a record**.

Past results don't guarantee future results. Any strategy can lose money, sometimes for weeks.

## How It Works (Under the Hood)

When a subscriber activates a marketplace strategy:

1. An **activated strategy** is created linking the creator's webhook to the subscriber's broker account
2. When the creator's webhook fires, signals go to **all subscribers** who have the strategy active
3. Each subscriber's trade executes independently with their own position sizing
4. The creator never has access to subscriber accounts or positions

## Best Practices

### For Subscribers
- **Read the whole record** before subscribing to a paid strategy, worst stretch included
- **Run it on your paper account first** to see how marketplace execution works
- **Start at 1 contract** until you're comfortable with how the strategy you chose behaves
- **Check in now and then** — the dashboard shows every trade, so you can confirm it matches what you expect

### For Creators
- **Write clear descriptions** — explain what the strategy does, what instruments it trades, and expected risk
- **Price competitively** — check what similar strategies charge
- **Maintain your strategy** — subscribers expect consistent signal quality
- **Build a record first** — a free listing with a few steady weeks on its record is the best marketing a paid listing can have

## Next Steps

- [Trading Strategies](./trading-strategies) — How activated strategies work
- [Copy Trading](./copy-trading) — Run one strategy across several of your accounts
- [Subscription & Pricing](./subscription-pricing) — What each plan includes
