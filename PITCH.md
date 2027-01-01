# Venue pitch: Wi-Fi that fans never have to think about

**The offer:** test automatic Wi-Fi in one busy area, at one event. Fans set it up once in the EventPulse app. After that, their phones join on their own, with no password or login page.

**The demo:** [play the eight-step story](https://lesotto.github.io/eventpulse-wifi-connect-v1/). Everything in it is simulated.

![Simulated venue screen: the concert area is full and a fix is waiting for approval](img/demo-crowd.png)

## What the venue gets

- **Fans stay connected at the worst moment.** When Wi-Fi is full, new phones stay on cellular instead of joining a connection that will not work.
- **Your team sees trouble early.** One screen shows which areas are full or down.
- **Your team stays in charge.** The AI agent suggests a fix. A person approves it.

## The demo math: one crowded concert

| | Before the fix | After the fix |
|---|---:|---:|
| People at the concert stage | 2,400 | 2,400 |
| Fans with automatic Wi-Fi turned on (35%) | 840 | 840 |
| Phones the Wi-Fi accepts (80% of capacity) | 400 | 880 |
| **Fans connected to Wi-Fi** | **400** | **840** |
| **Fans kept on cellular** | **440** | **0** |

The fix switches on two portable Wi-Fi units already on site, raising capacity from 500 phones to 1,100. These are sample numbers. Your own network will differ.

## The demo math: carrier payments

Mobile carriers may also pay when their customers' data travels over the venue's Wi-Fi.

**Visitors × share of data on Wi-Fi × GB per person × dollars per GB = payment**

| Case, 40,000 visitors | Share on Wi-Fi | GB each | Total data | Payment at $0.08 |
|---|---:|---:|---:|---:|
| Low | 20% | 0.5 | 4,000 GB | **$320** |
| Demo | 35% | 1 | 14,000 GB | **$1,120** |
| High | 60% | 2 | 48,000 GB | **$3,840** |

Visitors, share and GB are assumptions. The $0.08 is a target minimum, not a promise ([HeliumGeek, September 2026](https://heliumgeek.com/event-notes/2026-09-02-helium-community-call/)).

**These figures may be high.** Only customers of participating carriers count. In September, Helium's sales pitch was based on [one active U.S. carrier](https://heliumgeek.com/event-notes/2026-09-02-helium-community-call/). Helium also says [usage is not guaranteed](https://www.helium.com/plus), because each carrier decides whether to send traffic.

**A real-world check:** a college football stadium carried [16.8 TB of carrier data](https://heliumgeek.com/event-notes/2026-11-05-helium-community-call/) between September 22 and the November 5 report. At $0.08 per GB, that is about $1,344. This is our calculation, not a reported payment.

## Why do it, then?

The carrier payment is a small extra. The reason to act is a better visit, and the sales that may come with it.

In the demo, **63 extra $18 food orders** bring in more sales than the whole $1,120 carrier payment. That is fewer than 1 order for every 600 of the 40,000 visitors. This compares sales, not profit. Whether better Wi-Fi leads to more orders is what the test should measure.

## What the test should measure

1. How many fans turn on automatic Wi-Fi.
2. How many stay connected at the busiest hour.
3. How many app orders fail or are abandoned, compared with a similar area without it.
4. How quickly the team fixes a full or failed area.

Agree on the target for each one before the event.

## What we need from the venue

- Permission to test in one area at one event.
- The make and model of the Wi-Fi equipment. It must [support Passpoint](https://docs.helium.com/mobile/helium-plus-mobile/), the standard for automatic Wi-Fi sign-in.
- One person from the Wi-Fi team and one from operations.
- A decision on carrier payments. They are optional, and activation can take [up to six weeks](https://www.helium.com/plus).

**Still to confirm:** Helium partner access, test cost and event date.

**The decision today:** which area, and which event?

---

A FuzeBox concept. Not affiliated with or endorsed by Helium. The demo event is fictional and its photos are AI-generated.
