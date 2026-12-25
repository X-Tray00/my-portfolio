---
title: "Synthetic price is floored to 8 decimals, exposing LP principal to arbitrage"
severity: medium
submission: "#3818"
status: valid
---

## Root cause

The synthetic mid price is one USD price divided by another, kept at 8 decimals:

```solidity
mid = Math.mulDiv(mid, ORACLE_DECIMALS, mid2); // ORACLE_DECIMALS = 1e8
```

When the first token is much cheaper than the second, the result is a very small
integer, and rounding down removes a real share of the price.

## A worked example

Take a token at $0.00062 quoted against one at $3,000.

| Step | Value |
| --- | --- |
| True ratio, scaled by 1e8 | 20.667 |
| Stored price | 20 |
| Error | 3.2% below fair value |

The feeds are honest the whole time. The loss comes only from how the two prices
are combined.

## Impact

The pool centres its whole curve on that number, so every bin is priced too low.
An arbitrageur buys the cheap side, sells it at the real price, and the
difference comes out of the liquidity providers' principal.

## Fix direction

Carry more precision through the division and round only at the edge, in the
direction that protects the pool.

This finding was reported by many auditors in the contest.
