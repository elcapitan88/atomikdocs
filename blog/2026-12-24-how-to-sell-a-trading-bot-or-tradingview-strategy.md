---
slug: how-to-sell-a-trading-bot-or-tradingview-strategy
title: "How to Sell a Trading Bot or TradingView Strategy"
authors: [Cruz]
tags: [automated-trading, tradingview, platform-evaluation]
date: 2026-12-24
description: "How to sell your trading bot, algorithm or TradingView strategy on Atomik, step by step, and how it compares with TradingView, Whop and MQL5."
keywords: [how to sell a trading bot, sell trading bot, where to sell trading bots, how to sell a trading algorithm, sell trading strategy, how to sell TradingView strategy, how to sell TradingView indicators, TradingView marketplace fees, trading strategy marketplace, sell trading signals]
---

# How to Sell a Trading Bot or TradingView Strategy

If you have a futures strategy, you can sell it on [Atomik](https://atomiktrading.io/sell). You connect your TradingView alerts, or bring your Python or Pine Script code, and set your own price. When someone subscribes, your strategy trades in their own futures account. They never see your code, and you keep 80% of each sale.

This guide shows how to do that step by step. It also covers TradingView, Whop and MQL5, because a chart indicator or a MetaTrader robot belongs somewhere else.

<!--truncate-->

## How to sell your strategy on Atomik

### 1. Apply

Fill in the [short application](https://atomiktrading.io/sell). Tell us what the strategy trades, where it runs today and how long you've been running it. We read every application and answer by email. A creator account is free, and you don't need to buy a plan.

Already on Pro or Elite? You can skip this step and open **Settings > Creator**.

### 2. Add your strategy

Go to **Settings > Creator > Strategies** and choose **Add a strategy**. There are three ways to bring it in:

- **TradingView alerts:** your script stays in TradingView, and its alerts tell Atomik when to trade.
- **Pine Script:** paste the code and Atomik runs it.
- **Python:** upload the code and Atomik runs it.

### 3. Know how its record builds

Once the strategy is listed (step 5), each trade goes on its record when its signal fires, losing trades included. You can't upload past results or remove a bad week, and that's why buyers can trust it. [How the record is kept](https://docs.atomiktrading.io/guides/marketplace#how-the-record-is-kept) has the full rules.

### 4. Set up payouts

If you plan to charge, connect your own Whop account under **Settings > Creator > Earnings & payouts**. Whop checks your identity, which can take from a few minutes to a few days, then pays you directly. It works in most countries.

### 5. Set your price and list it

Open the strategy's menu and list it. Charge monthly, yearly or once, from $9.99, or list it free while the record builds. Say what it trades, how often, and how bad its worst stretch has been.

### 6. Buyers subscribe

A buyer can subscribe to your strategy on its own, without a full Atomik plan. They connect their futures account, choose the size, and your strategy trades it. You see your buyers and earnings in one place, but never their accounts.

## What you keep

Atomik's fee is 20%, the same for every creator. Whop can charge its own payment fees on top.

| Your monthly price | Atomik's fee | You keep, before any Whop fees |
|---|---|---|
| $29 | $5.80 | $23.20 |
| $49 | $9.80 | $39.20 |
| $99 | $19.80 | $79.20 |

Those are amounts per buyer, not a forecast. How many people subscribe depends on your strategy, its record and your price.

## Where should you sell it?

It depends on what you built.

| What you want to sell | Best place |
|---|---|
| A futures strategy or bot that trades by itself | **Atomik** |
| A TradingView indicator that people read on their own charts | **TradingView** |
| A MetaTrader robot (expert advisor) | **MQL5 Market** |
| A course, community or tool, under your own brand | **Whop** |

Here's how they compare. We're one of the four, so facts about the others come from their own websites, checked on December 24, 2026.

| | Atomik | TradingView Marketplace | Whop | MQL5 Market |
|---|---|---|---|---|
| **What the buyer gets** | Trades placed in their own futures account | Your script on their charts | Whatever you deliver | A program for MetaTrader |
| **Who keeps the record** | Atomik, from live signals | You publish your own results | You publish your own results | Shown on your product page |
| **Pricing** | Free, monthly, yearly or one-time | Monthly only | You choose | One-time from $30, or rental |
| **The seller pays** | 20% of each sale, plus any Whop fees | 0% today, plus a Premium or higher plan | From 2.7% + $0.30 per US card sale | 20% of each sale |

### Selling on TradingView

TradingView is the natural home for a chart indicator. [Its seller FAQ](https://www.tradingview.com/support/solutions/43000797373/) says you need a Premium or higher plan, and that the Marketplace sells monthly subscriptions only. The platform fee is currently 0%.

You can also sell elsewhere and give each buyer access to your invite-only script. **From February 1, 2027, each new person you add that way uses a seat.** Your plan includes 100 seats, and each extra 100 costs $300 a month.

### Selling on Whop

Whop gives you a store and a checkout. [Its fee page](https://docs.whop.com/fees) starts at 2.7% + $0.30 for a US card payment, with extra charges for international cards, currency conversion and payouts. You bring the product, deliver it and find most of the buyers.

If the product is a TradingView script, you still have to give each buyer access on TradingView, so the seat rule above applies.

### Selling on MQL5 Market

MQL5 Market is built into MetaTrader. [Its rules](https://www.mql5.com/en/market/rules) set a 20% commission and a $30 minimum price for paid products. A strategy written in Pine Script or Python has to be rewritten for MetaTrader first.

## Before you list it

1. **Check that you own it.** If you built on someone else's code, get their permission before you sell it.
2. **Run it live, even on paper.** A backtest shows what the rules would have done. A live record shows what they did.
3. **Say when it loses.** Buyers who know the worst stretch before they pay are less likely to leave during the next one.
4. **Think about the buyer's account size.** $100 a month is $1,200 a year. On a $5,000 account, the strategy has to make 24% a year just to cover that.
5. **Check the rules where you live.** Some countries, including the United States, regulate selling trading advice. If you're not sure, ask a lawyer before you charge anyone.

## FAQ

### Where can I sell my trading bot?

If it trades futures, [apply to sell it on Atomik](https://atomiktrading.io/sell), where it trades in each buyer's own account. MQL5 Market is the place for MetaTrader robots.

### How do I sell a TradingView strategy?

Connect the strategy's alerts to Atomik, then set a price and list it. Its record builds from the live alerts. Buyers get the trades, and your script stays private in TradingView.

### Can I sell a TradingView indicator?

If people read it on their charts, sell it on TradingView. If it sends buy and sell alerts, you can connect those alerts to Atomik and sell it as a strategy.

### Can I sell a trading strategy without giving away the code?

Yes. Buyers on Atomik never see it. If you use TradingView alerts, the script never leaves TradingView. If you bring Python or Pine Script code, it's stored with Atomik so we can run it.

### Do buyers need an Atomik plan?

No. They can subscribe to your strategy on its own. A full plan adds more accounts and the rest of the platform.

### How much money can you make selling a trading bot?

Nobody can tell you in advance. It depends on your price, how many people subscribe and how long they stay. At $29 a month, you keep $23.20 per buyer each month on Atomik, before any Whop fees.

---

**Ready to sell yours?** [Apply on Atomik](https://atomiktrading.io/sell). It takes a few minutes.

*Futures trading involves substantial risk of loss and is not suitable for every investor. Nothing here is financial or legal advice. Information about other companies comes from their public websites on December 24, 2026; check their sites for current details.*
