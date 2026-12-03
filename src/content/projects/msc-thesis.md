---
title: Policy Optimisation with Reliable Process Rewards for Mathematical Reasoning
order: 1
meta:
  - MSc thesis, University of Oxford
  - September 2025
summary: I explored how we can more reliably use process reward models to make models better at Maths. My thesis was supervised by [Dr. Desi Ivanova](https://desirivanova.com) and scored 83 (≥70 = Distinction).
links:
  - label: Read the thesis (PDF)
    href: /msc-thesis.pdf
---

<!--
  Page links: "#page=N" is the page of the PDF file, which in the current
  version is the printed page number + 5 (printed p.13 = PDF p.18).
  Re-check these if you replace public/msc-thesis.pdf.
-->

- *What was the general idea?* To get a measure of reward reliability, I looked at the disagreement among a collection of reward models: I hypothesised that the more they disagree, the less reliable the reward. I compared various ways to make their disagreement more meaningful and showed that it can be a statistically significant predictor of rewards being poor.
- *What's cool about this?* I think the approach to evaluate if disagreement between members is meaningful ([Section 3.2.3, page 19](/msc-thesis.pdf#page=24)) and a new idea to make disagreement more meaningful ([Nuclear norm penalty on ∆W, page 13](/msc-thesis.pdf#page=18)) are both quite neat.
- *What now?* I started an internship soon after completing the Master's and didn't try to make the thesis publishable. And getting LLMs to be better at Maths now seems like [a solved problem](https://www.washingtonpost.com/technology/2026/11/20/using-anthropic-ai-mathematician-claims-have-solved-riemann-hypothesis/). Nonetheless, I think ideas from this project are directly applicable to reinforcement learning settings where rewards are less verifiable, for example to complicated coding environments where reward-hacking often remains possible. It would be interesting to estimate the reward uncertainty of monitors that aim to catch reward-hacking attempts, and see what happens if we update more strongly when those monitors are highly certain. The machinery from Sections 3 and 5 could be a useful starting point for this.
