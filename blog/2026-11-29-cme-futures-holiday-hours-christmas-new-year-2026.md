---
slug: cme-futures-holiday-hours-christmas-new-year-2026
title: "CME Futures Holiday Hours: Christmas and New Year 2026"
authors: [Cruz]
tags: [trading-fundamentals, automated-trading]
date: 2026-11-29
description: "CME Globex hours for Christmas 2026 and New Year 2027: Dec 24 early closes for ES, NQ, crude, gold and Treasuries, the closed days and the Sunday reopen."
keywords: [CME holiday schedule, CME holiday hours 2026, futures market Christmas Eve 2026, is the futures market open on Christmas, CME Globex Christmas hours, futures market New Year's Day 2027, ES futures holiday hours, NQ futures holiday hours, CME early close December 24]
---

# CME Futures Holiday Hours: Christmas and New Year 2026

*Times below are from CME Group's [holiday and trading hours page](https://www.cmegroup.com/trading-hours.html), checked November 29, 2026. CME says holiday hours are "usually finalized approximately two weeks prior to the holiday," so check that page again in mid-December. All times are US Central (CT), with Eastern (ET) alongside.*

Christmas and New Year's Day both fall on a Friday this year, so each holiday week ends early: Christmas Eve is a short day for every major CME futures market, and Christmas Day and New Year's Day are closed. New Year's Eve runs a normal day.

<!--truncate-->

## The short answer

| Day | Equity index (ES, NQ, YM, RTY and micros) and interest rates | Energy, metals and FX | Grains and livestock |
|---|---|---|---|
| **Thu Dec 24** (Christmas Eve) | Early close **12:15 CT** (1:15 PM ET) | Early close **12:45 CT** (1:45 PM ET) | Day session 8:30 to **12:05 CT** |
| **Fri Dec 25** (Christmas Day) | Closed | Closed | Closed |
| **Sun Dec 27** | Normal Sunday open, 17:00 CT (6:00 PM ET) | Normal Sunday open | Normal schedule |
| **Thu Dec 31** (New Year's Eve) | Normal close, 16:00 CT (5:00 PM ET) | Normal close, 16:00 CT | Normal day session: grains stop trading at 13:20 CT, livestock closes 13:05 CT |
| **Fri Jan 1** (New Year's Day) | Closed | Closed | Closed |
| **Sun Jan 3** | Normal Sunday open, 17:00 CT (6:00 PM ET) | Normal Sunday open | Normal schedule |

CME's holiday table lists changes only for December 24 and December 31; it shows no session on December 25 or January 1, and nothing different for the Sundays after them. On a normal week, CME Globex opens on Sunday at 17:00 CT, after a pre-open from 16:00 CT, and those Sunday sessions count as the next Monday's trade date.

Bitcoin and other crypto futures follow their own holiday schedule on CME's table, so check them separately.

## Christmas 2026 in detail

**Thursday, December 24.** Every major market closes early:

- **Equity index futures** (E-mini and Micro S&P 500, Nasdaq-100, Dow and Russell 2000): close at 12:15 CT.
- **Interest rates** (Treasuries, SOFR): close at 12:15 CT.
- **Energy** (crude oil, natural gas, heating oil, gasoline): close at 12:45 CT.
- **Metals** (gold, silver, copper): close at 12:45 CT.
- **FX**: close at 12:45 CT.
- **Grains**: pause at 7:45 CT, pre-open at 8:00, open at 8:30 and close at 12:05 CT.
- **Livestock**: pre-open at 8:00, open at 8:30 and close at 12:05 CT.

CME's Christmas notes add two details. Day orders entered after a product's pre-open on Wednesday, December 23 are for the December 24 trade date and can keep working until that Thursday's close. CME's Christmas notes also list earlier closes for trade-at-settlement (TAS) orders, product by product, for example 11:30 CT for gold and 12:30 CT for crude oil, natural gas, heating oil and RBOB.

**Friday, December 25.** Closed.

**Sunday, December 27.** CME's table shows no change, so the normal Sunday open applies: 17:00 CT, for the Monday, December 28 trade date.

## New Year 2027 in detail

**Thursday, December 31.** A normal day. Equity index, interest rate, energy, metals and FX futures close at the usual 16:00 CT. Grains run their normal day session, pausing at 13:20 CT before the 13:30 CT close; livestock closes at 13:05 CT. CME's New Year notes say day orders entered after a product's pre-open on Wednesday, December 30 are for the December 31 trade date, and TAS closes at its regular time.

**Friday, January 1.** Closed.

**Sunday, January 3.** Normal Sunday open, 17:00 CT, for the Monday, January 4 trade date.

## What the holiday schedule means for automated strategies

A strategy doesn't know it's Christmas Eve unless you tell it. A few things to check before December 24:

1. **Time-based exits.** If your strategy goes flat at a set time, say 15:00 or 15:55 CT, that time never arrives on December 24: equity index futures stop trading at 12:15 CT. A position still open at the early close stays open until Sunday evening, through three days with no trading.
2. **Alerts after the close.** A TradingView alert that fires after the early close can't be filled; the exchange isn't accepting orders for that market until it reopens.
3. **Overnight and Sunday gaps.** The next price after the Christmas break is Sunday at 17:00 CT. Stops resting at your broker are working orders, but if the market opens beyond your stop, the fill comes at the first available price, not the stop price.
4. **Switching strategies off.** On most platforms, switching a strategy off stops new entries; it doesn't close a trade that's already open. On Atomik that's how it works too, so flatten the position first if you don't want to hold it over the holiday.
5. **Backtests and data.** December 24 shows up in historical data as a short session. A strategy that measures "the first hour" or "the last hour" of the day will see a different day than usual, and indicators built on daily bars get one short bar.

If you'd rather sit the short day out entirely, the simplest approach is to switch your strategies off after the close on Wednesday, December 23, flat, and back on for the Sunday, December 27 open.

## FAQ

### Is the futures market open on Christmas Eve 2026?

Yes, with early closes. CME equity index and interest rate futures close at 12:15 CT (1:15 PM ET), and energy, metals and FX at 12:45 CT (1:45 PM ET), per CME's holiday table as of November 29, 2026.

### Is the futures market open on Christmas Day?

No. CME Globex has no session on Friday, December 25, 2026. Trading resumes on the normal Sunday schedule, at 17:00 CT on December 27.

### Do ES and NQ close early on New Year's Eve 2026?

No. CME's holiday table shows a normal 16:00 CT close for equity index futures on Thursday, December 31, 2026.

### Is the futures market open on New Year's Day 2027?

No. CME Globex is closed on Friday, January 1, 2027, and reopens on the normal Sunday schedule at 17:00 CT on January 3.

### Where do these times come from?

From CME Group's own [holiday and trading hours page](https://www.cmegroup.com/trading-hours.html), checked November 29, 2026. CME notes that the schedule is subject to change and is usually finalized about two weeks before each holiday. Your broker may also stop accepting orders a little before the exchange closes, so check its notices too.

---

*Futures trading involves substantial risk of loss and is not suitable for every investor. This article is general information, not financial advice. Holiday hours are set by CME Group and can change; CME's page is the authority.*

*Run automated futures strategies? See how [Atomik runs a strategy on its servers in your own account](https://atomiktrading.io/automate-trading-strategy), with a paper account on every plan.*
