---
title: "Self-liquidation keeps the collateral and leaves depositors the debt"
severity: high
submission: H-13
status: valid
---

## In one sentence

A borrower could liquidate their own position, keep the collateral that should
have been seized, and have the remaining debt written off against everyone else.

## What went wrong

Each contract assumed the other one was checking, like a group project.

1. The router's `liquidation_call` never rejected the case where the liquidator
   and the borrower are the same address.
2. With `receive_a_token = true`, the collateral moves between accounts inside
   the aToken contract. When both accounts are the same, that move changes
   nothing in storage, and it does not fail either.

The router then carried on as if the collateral had been seized. On a position
capped by its collateral, it burned the borrower's leftover debt and booked it
as a reserve deficit.

## Impact

The deficit belongs to the reserve, so depositors pay for it. The borrower walks
away with the collateral and without the debt.

## Fix direction

Reject self-liquidation at the router, and make the transfer helper refuse
`from == to` instead of silently succeeding.

This finding was reported by several auditors. The full version, with code
references, is in the [public report](https://code4rena.com/reports/2026-04-k2).
