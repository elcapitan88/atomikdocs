---
sidebar_position: 5
title: "Trade a Pine Indicator's Alerts"
description: "Turn a Pine Script indicator into a strategy that trades its own alerts, right from your dashboard: pick which alert buys and which sells, set a stop, and Atomik saves a strategy copy you can backtest and activate."
keywords: ["Pine Script indicator to strategy", "trade TradingView indicator alerts", "alertcondition strategy", "automate Pine indicator", "Pine Script automation"]
---

# Trade a Pine Indicator's Alerts

A Pine Script **indicator** draws signals and sends alerts, but it has no buy or sell orders of its own, so on its own it can't trade. Most indicators still say exactly when to buy and sell through their alerts (`alertcondition(...)`). **Run as strategy** uses those alerts: you pick which alert buys and which sells, and Atomik writes a **strategy copy** of the script that trades them.

Your indicator stays exactly as it is. The copy is saved with your strategies as **"Name (strategy)"**, and you backtest and activate it like any other Pine strategy. Making the copy is free: no AI credits are used.

## What you need

| Requirement | Why |
|---|---|
| A Pine indicator on Atomik's Pine engine | Paste it into ARIA on your dashboard |
| At least one `alertcondition(...)` in the script | These are the alerts you can trade. If it has none, see [No alerts?](#no-alerts) |
| A paper account to start on | Always start on [paper](./paper-trading). Broker accounts need a backtest first |

## Two ways to do it, both on your dashboard

**With ARIA.** Paste the indicator into ARIA. When it's imported, the card shows **Trade its alerts**: click it (or just ask *"make my SuperTrend trade its buy and sell alerts"*). ARIA lists the script's alerts, asks which ones to use, makes the copy, and offers a chart preview and a backtest.

**When you activate it.** If the indicator is already on your chart, open **Activate a strategy** and pick it. It's labelled *indicator, chart only*. A short form opens under it: pick the alerts, then activate on your paper account.

## The choices

| Setting | What it does | Default |
|---|---|---|
| **Buy when** | The alert that goes long | Atomik suggests the first alert that reads like a buy |
| **Sell when** | The alert that goes short | The first alert that reads like a sell |
| **Exit when** *(optional)* | An alert that closes the position | None |
| **Trade direction** | *Long and short*: each signal reverses the position. *Long only* / *Short only*: the opposite signal just closes the trade | Long and short |
| **Stop loss** | × ATR (14), points, or none | **1.5 × ATR** |
| **Take profit** | None, × ATR, points, or a multiple of the stop | None |

You can pick just a buy alert or just a sell alert. With no stop, a trade stays open until the opposite signal, so set a stop before trading live.

You can change the direction, stop and take profit later in the strategy's settings, under **Atomik trading**.

:::tip Picking between similar alerts
Many indicators have a "Potential" and a "Confirmed" version of the same signal. The strategy already waits for the bar to close (see below), so the plain or "Potential" alert is usually the one you want. The "Confirmed" version is often the same signal one bar later.
:::

## How it trades, compared with the alerts

The strategy trades the **same signals** as the indicator's alerts, but not always at the same instant:

- **Entries wait for the bar to close** and fill at the next bar's open, usually within a tick or two of the alert's price.
- **A signal that fires mid-bar and is gone by the close never trades.** A live alert can fire on a forming bar and then disappear; the strategy only trades what the bar closed with.
- **Stops and take profits** are exits sent the moment price touches the level. They are market orders, so a live fill can be a tick or two away from the level.
- **The indicator's own win-rate table isn't your P&L.** Your backtest shows real results for the trades the strategy takes.

## Before you go live

1. **Activate it on paper first** and watch a few trades.
2. **Backtest the copy**: ask ARIA to backtest it. Broker accounts (anything that isn't paper) need a backtest before the strategy can go on them.
3. Then activate it on your broker account.

## No alerts? {#no-alerts}

Some indicators only draw: they have no `alertcondition(...)` calls, so there's nothing to pick. Ask **ARIA** to turn the indicator into a strategy instead. ARIA rewrites it with entries and exits based on its logic, and the result still goes through the Pine engine's checks and a backtest before it can trade.

## Good to know

- **We copy your indicator's signals; we don't vouch for them.** An indicator's alerts aren't a tested trading system. Backtest, then paper trade.
- **Repainting inside the script** (for example `request.security` with lookahead, or code that looks at future bars) can make a backtest look better than live trading. That's true of any Pine strategy.
- The copy keeps the script's header and licence comments untouched.
