---
sidebar_position: 10
sidebar_label: "Strategy Builder"
title: "AI Strategy Builder"
description: "Describe a trading strategy in plain English and Atomik's AI writes the Python, validates it in the live engine's sandbox, and backtests it against real futures data."
keywords: ["AI strategy builder", "AI trading strategy", "no-code trading strategy", "generate trading strategy", "backtest AI strategy", "futures strategy builder"]
---

# AI Strategy Builder

The Strategy Builder turns a plain-English description of a trading idea into working Python strategy code — validated, backtested against real historical data, and ready to activate on a paper or live account. No programming required, though you can read and edit every line it writes.

It lives on your **dashboard**: open **ARIA** from its button in the right-hand rail (or press Ctrl+K; on a phone, tap the **ARIA** tab). The chart, your backtest's trades and your live trading all stay on the same screen. The old `/strategy-builder` page now opens the dashboard, and every old link still lands in the right place.

## How it works

```
Describe the idea → ARIA writes Python → validated in the engine's sandbox → backtest on your chart → refine → activate
```

1. **Describe** — tell ARIA what you want: "Go long on a 5-minute opening-range breakout on MNQ, 20-tick stop, 40-tick target, flat by 4 PM." ARIA lays out the rules it understood, marks anything it **assumed**, and asks when something is missing. The more specific you are about entries, exits and sessions, the better the first draft. Want to check the rules before anything is written? Say "show me the rules first" (or start with "stop"): ARIA lays them out and asks her questions, and writes no code and runs no backtest until you say go.
2. **Generate** — ARIA writes a complete strategy against Atomik's strategy contract: the same `BaseStrategy` interface the live engine runs, and checks it. The code card shows whether it passed, with line numbers for anything that didn't.
3. **Backtest** — ask ARIA ("backtest it on MNQ 5m for the last 3 months"), or open **Backtest results** under the chart and use **New backtest** to pick the symbol, timeframe and dates yourself. Every trade appears on the chart with its stop and target; step through them with ◀ ▶ (or `[` `]`). You get win rate, profit factor, drawdown, the equity curve and the full trade log. If a backtest takes no trades at all, ARIA checks her own code and tells you why in plain words, at no cost.
4. **Refine** — ask for changes ("add a volume filter", "move the stop to 30 ticks") and re-test. Asking *questions* about your strategy costs no credits.
5. **Activate** — when you're happy, click **Activate**, pick the accounts (paper is ticked first), optionally set dollar **risk limits** (per trade, daily loss, daily profit, max total loss), and confirm. No account connected yet? The card links you to connect one. It runs on Atomik's engine against live market data — start on [paper](./paper-trading). Paper and real fills then show on the chart next to what the backtest expected.

## Ask about your account and Atomik

ARIA can also look things up for you. Questions cost no credits.

- **Your trades**: "Show me yesterday's losing trades", "Which strategy took that MNQ short?" ARIA lists each trade with its entry, exit, result, account and strategy, and says which ones are paper and which are live. Times are New York time.
- **Your plan**: "How many credits do I have left?", "How many accounts can I connect?"
- **The marketplace**: "What gold strategies are there?", "What was Shogun's worst day?" ARIA reads you the listing and its record. She doesn't tell you which one to pick.
- **How Atomik works**: "How do I connect Tradovate?" ARIA searches these help pages and gives you the link.

ARIA doesn't rebuild another creator's [marketplace](./marketplace) strategy, or make a copy of one. She can explain its record, help you decide how to set it up, or build your own idea from your own rules.

## See the rules as a diagram

Open the **Rules** tab under the chart (or **Open diagram** on ARIA's rules card) to see the strategy drawn as a flow: setup → entry → stop and target → exits. After a backtest, each card shows what that rule did ("hit 18× · +360 pts").

Click any card to change it yourself: a stop, a target, a session, an entry condition. Your edits show as "rules changed by hand"; press **Rebuild** and ARIA rewrites the code to match, then you backtest again. **Undo my changes** puts the rules back.

With a backtest open, switch **Click a rule to** from **Edit it** to **See its trades**: clicking a card then narrows the chart and the trade log to the trades that rule opened or closed (**Show all trades** clears it), and picking a trade lights up the rules that opened and closed it.

Prefer to lay the rules out yourself? With no strategy open, **Start from an empty board** gives you a blank board to fill in; **Rebuild** then has ARIA write the code.

## Your strategies

**My strategies** (the library button at the top of ARIA) lists everything you've built: open one to put it on the chart, backtest it again, duplicate it, read its rules, publish it to the [marketplace](./marketplace) (Pro and Elite), or delete it (a strategy that's trading can't be deleted). **Select** deletes several at once, and **Explore variations** in a strategy's menu starts an ARIA Research plan from it. Every backtest is kept: **Backtest results → Backtests** lists a strategy's runs and compares any two, and **Forward test** shows how it has really done on your accounts, trade by trade, next to the backtest.

## Paste a TradingView Pine strategy

Paste a Pine Script strategy into ARIA and send it. ARIA imports it as written, tells you what it supports and what it doesn't, and previews its trades on your chart for free. You can then backtest it and activate it like any other strategy.

Is it a Pine *indicator* (it only sends alerts)? ARIA's import card offers **Trade its alerts**, which makes a strategy copy that trades them; see [Trade a Pine indicator as a strategy](./pine-indicator-as-strategy).

## Paste your own Python

Already have a strategy written for Atomik's engine? Paste the Python into ARIA and send it. ARIA spots it, checks it with the same validator the engine uses and saves it **as written**: no AI rewrite, no credits. Then backtest and activate it like any other strategy.

## Bring a strategy from ChatGPT, Claude or another AI

An AI chat can write a strategy, but it can't tell you whether it works. Bring it here to test it:

- **Pine Script or Python written for Atomik:** paste it into ARIA. It's imported as written, with no credits.
- **Code for something else** (pandas, Backtrader, NinjaScript, EasyLanguage): it can't run on Atomik directly. Paste it anyway: ARIA reads what it does, shows you the rules to confirm, and writes it as an Atomik strategy (3 credits). Up to 16,000 characters.
- **No code, only rules:** paste the rules.
- **Skip the copying:** connect Claude or another assistant with the [MCP connector](./mcp-connector). It then writes for Atomik's real rules, checks the code, backtests it and saves it to your account.

Check the rules before you test: a chat often adds a detail you never asked for. Then read [what the result says](./backtesting#read-your-result).

## ARIA Research

Ask ARIA to research an idea ("find a better stop for this", "what works on gold in the first hour?"). ARIA drafts a research plan for free; nothing runs and no research credits are spent until **you** click **Approve** on the plan card. Runs, reports and ideas live in the **Research** view (the flask button at the top of ARIA), and a free **Health Check** looks at the strategy you have open.

## Watch an AI build

When you build with Claude through the [MCP connector](./mcp-connector), the build shows live in ARIA on your dashboard. **Take over** brings the strategy onto your chart to backtest and activate.

## On your phone

Everything above works on a phone: ARIA opens as a sheet, the backtest's trades draw on the chart, and **Backtest** sits with your trades in the bottom sheet.

## AI credits

AI work is billed in credits, priced by what each action actually costs:

| Action | Credits |
|---|---|
| Build a new strategy | 3 |
| Adjust an existing strategy | 1 |
| Ask a question about your strategy | **0, always included** |

| Plan | AI credits / month | Backtests / month |
|------|-------------------|-------------------|
| Builder | 75 | 30 |
| Pro | 300 | 200 |
| Elite | 600 | 500 |

Credits reset at the start of each billing month, with a daily ceiling so one busy day can't consume the whole month. Builder uses the Standard AI model; on Pro and Elite you can switch on the **Premium** model (under ARIA's message box) for longer, more intricate strategies, at 2 extra credits per build or change. Your remaining credits are always shown there too. Heavy chatting can also reach a [monthly AI limit](./subscription-pricing#aria-messages); ARIA warns you first.

## Symbols and data

What you can backtest depends on your plan:

| Plan | Symbols | Max range per backtest |
|------|---------|------------------------|
| Builder | MNQ, MES, MGC, ES, NQ | 90 days |
| Pro | + YM, RTY, CL, GC, SI, ZB | 1 year |
| Elite | + YM, RTY, CL, GC, SI, ZB | 5 years* |

*Bounded by stored history — Atomik warehouses roughly two years of data for the major contracts. The backtest form shows each symbol's exact stored range under the date pickers.

Timeframes: 1s, 1m, 2m, 3m, 5m, 10m, 15m, 30m, 1h, 2h, 4h, 1d. Backtest the same timeframe your strategy's code declares.

## Write your own Python instead

ARIA is one door; your own code is another. Choose **Engine Strategy** in the dashboard's Create flow (it opens ARIA ready for your paste), or use the [MCP connector](./mcp-connector) to have Claude write strategies into your account. All three paths produce the same thing: a validated strategy that backtests and activates identically.

## Honest expectations

The Builder makes it fast to *test* ideas — it does not make ideas good. Most strategy ideas fail honest backtesting; that's the point of testing before risking money. Read [How Backtesting Works](./backtesting) to understand exactly what the simulator does and doesn't model, and treat a good backtest as permission to try it on paper, not proof it will make money live.

## Next steps

- [How Backtesting Works](./backtesting) — the fill model, honestly
- [Paper Trading](./paper-trading) — the step between a good backtest and real money
- [Trading Strategies](./trading-strategies) — activation and exits
- [MCP Connector](./mcp-connector) — build from Claude, then take over on your dashboard
