# 可数覆盖的代价下确界满足外测度公理
`imp.premeasure-to-outer` · 推出 · strong 边 · 根 `../`

`def.outer-measure` 外测度 + `def.bound` 界与确界 + `prop.countable-union` 至多可数集的可数并 → `prop.outer-measure-induced` 可数覆盖诱导的外测度

用空集列覆盖空集得 $\mu^*(\emptyset)=0$。大集合的每个覆盖也覆盖其子集，故有单调性。若 $\sum_j\mu^*(A_j)=+\infty$，次可加性自动成立。否则给定 $\varepsilon>0$，按下确界定义为每个 $A_j$ 选代价小于 $\mu^*(A_j)+2^{-j}\varepsilon$ 的可数覆盖（$j\ge1$）。这些覆盖的成员以 $\mathbb N\times\mathbb N$ 为指标，由 `prop.countable-union` 可排成一列，它覆盖 $\bigcup_j A_j$。各项非负，新列的每个部分和只涉及有限多个覆盖中的有限多项，故总代价至多为 $\sum_j\mu^*(A_j)+\varepsilon$。令 $\varepsilon$ 趋于零即得结论。
