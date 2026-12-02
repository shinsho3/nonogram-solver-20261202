# Nonogram Solver (Node 22)

A deterministic nonogram solver in `main.ts` (Node 22, standard library only) for [Build the best nonogram solver (2 December 2026)](https://make.fun/c/nonogram-solver-01-run-20261202).

## Algorithm
- Exact zero-allocation DP line propagation with dynamic bounds
- Exact FP1 probing + deterministic backtracking DFS for small/residual grids
- Log-odds (LLR) damped HMM Forward-Backward belief propagation with safe-core extraction and iterative attenuated anchoring for 40–70 grids
- Purely deterministic work-count budgets (no wall-clock reads)

## License
MIT (see `LICENSE`).

[![make.fun · nonogram-solver-01-run-20261202](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)
[![rank](https://make.fun/badge/nonogram-solver-01-run-20261202/shinsho3/nonogram-solver-20261202/rank.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)
[![reward](https://make.fun/badge/nonogram-solver-01-run-20261202/shinsho3/nonogram-solver-20261202/reward.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)
