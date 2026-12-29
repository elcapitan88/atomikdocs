---
sidebar_position: 6
title: "Strategy Marketplace"
description: "Browse, subscribe to, and sell trading strategies on the Atomik Trading marketplace, and how each strategy's record is kept."
keywords: ["strategy marketplace", "buy trading strategy", "sell trading strategy", "creator monetization", "strategy track record"]
---

# Strategy Marketplace

The Atomik Marketplace is where you pick a strategy to run in a futures account in your name, and where creators list strategies for others to run. Pro and Elite members switch a published strategy on in their own account; creators can charge a monthly price for theirs.

Each strategy has one record, with every trade on it. The record comes from the strategy's own live signals, not from a backtest and not from anything a creator uploads. [How the record is kept](#how-the-record-is-kept) explains exactly what it counts.

![The Atomik marketplace: strategies and their records](/img/screenshots/marketplace.png)

## For Subscribers

### Browsing Strategies

1. Go to the [Marketplace](https://atomiktrading.io/marketplace). You don't need an account to look.
2. Browse the rows at the top (**Steadiest right now**, one row per market, **Building a record**), or use **All strategies** to filter by market, how often it trades, and price, sorted steadiest first, smallest drawdown, longest record, or newest
3. Open a strategy to see its full record: weeks up, net result, worst stretch, trades, win rate, typical hold, and price

### Who can run marketplace strategies

Marketplace strategies, free or paid, come with the **Pro** and **Elite** plans. Builder is for automating your own signals, so it doesn't include them. Anyone can browse the marketplace and read every record before choosing a plan.

### Running a Strategy on Paper First

Every plan includes a paper account, with simulated money and real market prices. On Pro or Elite, you can link a marketplace strategy to your paper account first and watch how it trades before you point it at a live account. Paid strategies show **See the record** before you subscribe, so you can read every trade before you decide.

### Subscribing to a Strategy

1. Open the strategy's record and click **Subscribe** (on Pro or Elite)
2. **Paid strategies**: complete checkout, and the strategy is added to your account. Free ones are added right away
3. In the dashboard's **Strategies** panel, link the strategy to the account it should trade and set the quantity

Once it's linked and switched on, the strategy you chose trades that account on its own. You don't need to watch it.

### Setting It Up with ARIA

Once you're subscribed and have a plan with ARIA, open the strategy's record and click **Set up with ARIA**. She reads the record and shows you its worst day and worst stretch at 1, 2 and 3 contracts. You tell her how many contracts, which market if it trades several, and any limits you want.

ARIA then fills in a card with your choices. Tick the accounts and click **Activate**: nothing is switched on until you do, and a real account asks you to confirm once more. ARIA doesn't pick the size for you. If you'd rather do it yourself, use the **Strategies** panel as above.

### Managing Subscriptions

View and manage your marketplace subscriptions in **Strategies**:

- **Activate/Deactivate**: Toggle execution on or off without unsubscribing
- **Change broker account**: Switch which account executes the strategy
- **Unsubscribe**: Stop receiving signals entirely

### Reviewing a Strategy

Once a strategy has closed at least one trade on your account, you can review it with 1 to 5 stars and an optional comment. Paper, demo, and live accounts all count, and you can still review it after you unsubscribe.

1. Open the strategy in the [Marketplace](https://atomiktrading.io/marketplace), or click **Leave a review** next to it in the dashboard's **Strategies** panel
2. Scroll to **Reviews**, pick your stars, and click **Post review**

Everyone can see your username, your review, and how you ran the strategy: live, demo, or paper, with the number of trades and days. You can edit or delete your review at any time.

### Tier Requirements

| Action | Required Tier |
|--------|--------------|
| Browse marketplace | Anyone — no account needed |
| Run marketplace strategies (free or paid, paper or live) | Pro or Elite |
| Sell strategies | Pro or Elite, or an approved creator account (free) |

## For Creators

### Publishing a Strategy

To sell strategies on the marketplace, you need:

1. **A Pro or Elite plan, or creator approval.** No plan, or on Builder? [Apply to sell](https://atomiktrading.io/sell). Once we approve you, a creator account is free.
2. **Payouts, if you charge.** You connect your own Whop payout account in **Settings > Creator > Earnings & payouts**. Whop checks your identity, which can take from minutes to a few days. Free listings don't need it.

A free creator account is for selling: up to 3 TradingView webhooks and 3 listed Python or Pine strategies. It doesn't run strategies on your own accounts, paper or real. That, ARIA and backtests need a plan. On a free creator account, alerts to a strategy that isn't listed don't trade or go on a record.

**Publishing:**

1. Open **Settings > Creator > Strategies** and choose **Add a strategy**: TradingView alerts, Python, or Pine Script
2. For TradingView alerts, copy the webhook URL and message into your alert. On a free creator account, **Last alert** on the card shows when one arrives
3. Choose **List it** and fill in:
   - **Name and description** — what the strategy does, what it trades, and the risk
   - **Price** — free, monthly, yearly, or one-time (from $9.99)
   - **Default size** — how many contracts your strategy trades on its record. If it takes profit in parts, set a size big enough to split. Changing it recalculates the whole record at the new size
4. Confirm — your strategy appears in the [marketplace](https://atomiktrading.io/marketplace), and its record builds from its live signals

**Your record comes from your strategy's live signals.** Each trade is recorded when the signal fires, at the signal price. You can't upload results, and losing trades stay on the record. A free strategy with a steady record is the best sales page a paid one can have. The rules are in [How the record is kept](#how-the-record-is-kept).

### Pricing Your Strategy

You set the price. **You keep 80% of each sale; Atomik's fee is 20%**, the same for every creator. Whop, our payment provider, can charge its own fees.

**Example:** on a $29/month sale, Atomik's fee is $5.80 and $23.20 is yours, before any Whop fees.

A new price applies to new buyers. People who already bought keep theirs.

### Managing Your Strategies

In **Settings > Creator**, you can:

- View subscriber counts and earnings
- Update pricing and descriptions
- Enable/disable listings
- Track payout history

### ARIA Doesn't Copy Your Strategy

If a member asks ARIA to rebuild or copy your listed strategy, she says no. She can read them the public listing and record, and help them set it up on their own account. You can still ask ARIA to change your own strategies.

### Reviews of Your Strategies

Only members who have run your strategy can review it, and you can't review your own. Reviews show on the strategy's marketplace page and in the **Reviews** tab of your creator page.

Open your strategy in the marketplace to **Reply** to a review or **Report** one that is abusive or false. We check every report. We don't remove a review only because it's negative.

## How the Record Is Kept

Every strategy on the marketplace has one record, kept the same way for all of them:

- **From the strategy's own live signals.** Each trade is recorded when the strategy signals, at the signal price. It is not a backtest, and it is not built from subscribers' broker fills.
- **One market per strategy.** The record follows one fixed market: the one the strategy has traded most. It is picked once and never switched to whichever market looks best. A creator can declare a market instead; it counts from the declaration forward, and nothing from before is added in.
- **At the size shown, before fees and slippage.** The size is the default size the creator set, or 1 contract if they haven't set one. The whole record uses that one size. It says how the record is counted, not how much you should trade. Real fills can differ from the record.
- **Another size can give a different result.** Some strategies close a trade in parts. With fewer contracts there may not be enough to split, so the result isn't always the same amount per contract.
- **Rows that can't be real trades are left out:** a row marked as a backfill, a fixed stop-loss that closed in profit, or a hold that couldn't have happened.
- **Losing trades and losing weeks stay.** Weeks up come first, the net result in dollars sits underneath, and the worst stretch is always shown.
- **Ranking takes time.** A strategy is ranked (**Steadiest**) only once it has 8 weeks and 20 trades on the record and is up overall. Ranked strategies are ordered by net result compared with their worst stretch, so trading a bigger size doesn't move a strategy up by itself. Newer strategies still show their numbers, tagged **Building a record**.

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
- [Subscription & Pricing](./subscription-pricing) — Tier requirements for marketplace access
