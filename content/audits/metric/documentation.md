## Somebody has to pay for the rounding

Metric is a DEX where liquidity follows an asset's live price instead of waiting
at fixed levels. That makes the price provider the most important contract in the
system: every bin in a pool is placed relative to the number it returns.

So that is where I spent the time. When a pair has no direct feed, the provider
builds a synthetic price by dividing one USD price by another. Integer division
always throws something away, so I went looking for how much, and out of whose
pocket.

## Outcome

One Medium, credited in the Sherlock contest. The write-up is in the Findings tab.
