---
title: I taught a robot to roast my chess games
order: 3
meta:
  - Personal project
  - Substack
  - May – Aug 2026
summary: "What the title says :D This was effectively a computer vision project: the key difficulty was getting the robot to reliably recognise chess moves (or equivalently, board positions)."
links:
  - label: Write-up (Substack)
    href: https://felixfabricius.substack.com/p/i-taught-a-robot-to-roast-my-chess
  - label: Code (GitHub)
    href: https://github.com/felixfabricius/robot-chess-commentator
  - label: Dataset (Hugging Face)
    href: https://huggingface.co/datasets/felixfabricius/robot-chess-commentator-squares
---

- **The approach.** Delegating this to frontier models via API calls did not work at all, so I instead trained a CNN to classify individual squares, and then pieced those predictions together into position estimates. This achieved 94.6% accuracy!
- **The data.** To train the CNN, I created a dataset of 23,744 labelled chess square images, and figured out various ways to make the inputs to the CNN more useful.
