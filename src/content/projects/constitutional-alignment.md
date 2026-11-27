---
title: "Encouraging general generalisation: Teaching Gemma (To Articulate) Why"
order: 2
meta:
  - LessWrong
  - Sep – Oct 2026
summary: I evaluated how well various approaches get Gemma 3 27B-IT to act in accordance with a constitution I designed.
links:
  - label: Read the blog post
    href: https://www.lesswrong.com/posts/cvFhcjjfmE84uneKL/encouraging-general-generalisation-teaching-gemma-to
  - label: Code
    href: https://github.com/felixfabricius/constitutional-alignment
---

- I think the evaluation set-up in this project was very neat: it involved newly designed agentic misalignment scenarios and allowed me to evaluate different types of alignment generalisation, including the novel concept of "generalisation across principles", i.e. the idea that aligning a model to one part of a constitution also makes it more aligned to another part of the constitution.
- That said, I'm a bit less excited about constitutional alignment training going forward. I'm particularly worried that reinforcement learning misaligns models. And the types of models most capable of causing harm are likely also those whose behavioural prior from before RL has been overwritten the most, because they underwent the most intense RL.
