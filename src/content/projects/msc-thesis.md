---
title: Policy Optimisation with Reliable Process Rewards for Mathematical Reasoning
order: 1
meta:
  - MSc thesis, University of Oxford
  - September 2025
  - Supervised by Dr. Desi Ivanova
  - "Scored 83/100 (≥70 = Distinction)"
summary: In my Master's thesis I explored how we can more reliably use process reward models to make models better at Maths.
links:
  - label: Read the thesis (PDF)
    href: /msc-thesis.pdf
citation: |
  @mastersthesis{fabricius2025reliable,
    title  = {Policy Optimisation with Reliable Process Rewards for Mathematical Reasoning},
    author = {Fabricius, Felix},
    school = {University of Oxford},
    type   = {{MSc} thesis},
    year   = {2025},
    month  = sep,
    url    = {https://felixfabricius.github.io/msc-thesis}
  }
---

<!--
  Page links: "#page=N" is the page of the PDF file, which in the current
  version is the printed page number + 5 (printed p.13 = PDF p.18).
  Re-check these if you replace public/msc-thesis.pdf.
-->

- **The idea.** To get a measure of reward reliability, I looked at the disagreement among a collection of reward models: I hypothesised that the more they disagree, the less reliable the reward.
- **The result.** I compared various ways to make their disagreement more meaningful and showed that it can be a statistically significant predictor of rewards being poor.
- **The neatest bits.** I think the approach to evaluate if disagreement between members is meaningful ([*Section 3.2.3*, page 19](/msc-thesis.pdf#page=24)) and a new idea to make disagreement more meaningful ([*Nuclear norm penalty on ∆W*, page 13](/msc-thesis.pdf#page=18)) are particularly neat.
- **What now?** I started an internship soon after completing the Master's and didn't try to publish the thesis. And getting LLMs to be better at Maths now seems like a solved problem. Nonetheless, I think ideas from this project are directly applicable to reinforcement learning settings where rewards are less verifiable, for example to complicated coding environments where reward-hacking often remains possible. It would be interesting to estimate the reward uncertainty of monitors that aim to catch reward-hacking attempts, and see what happens if we update more strongly when those monitors are highly certain. The machinery from Sections 3 and 5 could be a useful starting point for this.
