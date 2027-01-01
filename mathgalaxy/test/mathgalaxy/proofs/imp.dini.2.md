# 从局部误差估计中抽取有限子覆盖
`imp.dini` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.pointwise-convergence` 逐点收敛 + `def.metric-continuity` 度量空间的连续 + `def.compact` 紧 + `prop.limit-order-preservation` 极限的保序性 + `thm.triangle` 三角不等式 → `thm.dini` Dini 定理

1. 对每个 $x \in X$，固定 $k$ 后在 $f_k(x)\le f_m(x)$（$m\ge k$）中令 $m\to\infty$，由极限保序性得 $f_k(x)\le f(x)$。由逐点收敛存在 $n_x$ 使 $0 \le f(x) - f_{n_x}(x) < \varepsilon$（这里用到了「$f_n(x)$ 单调递增地收敛到 $f(x)$」）。
2. 由 $f$ 与 $f_{n_x}$ 都连续，存在 $x$ 的开邻域 $U_x$ 使 $y \in U_x$ 时 $|f(y) - f(x)| < \varepsilon$ 且 $|f_{n_x}(y) - f_{n_x}(x)| < \varepsilon$。

> 续见 proofs/imp.dini.3.md
