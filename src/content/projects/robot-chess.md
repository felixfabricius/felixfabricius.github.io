---
title: I taught a robot to roast my chess games
order: 3
meta:
  - Substack
  - May – Aug 2026
media:
  src: /media/robot-demo.webp
  alt: The robot watches a chess move being played and comments on it
  width: 426
  height: 240
links:
  - label: Watch the robot commentate a game
    href: https://www.youtube.com/watch?v=uJND-hUhZHU
    primary: true
  - label: Read how it works
    href: https://felixfabricius.substack.com/p/i-taught-a-robot-to-roast-my-chess
  - label: Code
    href: https://github.com/felixfabricius/robot-chess-commentator
  - label: Dataset
    href: https://huggingface.co/datasets/felixfabricius/robot-chess-commentator-squares
---

- This was effectively a computer vision project: the key difficulty was getting the robot to reliably recognise chess moves (or equivalently, board positions). Delegating this to frontier models via API calls did not work at all, so I instead trained a CNN to classify individual squares, and then pieced those predictions together into position estimates. This achieved 94.6% accuracy!
- To get this to work, I created a dataset of 23,744 labelled chess square images, and optimised the inputs to the CNN in various ways (see the [blog post](https://felixfabricius.substack.com/p/i-taught-a-robot-to-roast-my-chess) for details).
