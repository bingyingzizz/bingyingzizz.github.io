# 两列距离趋于零的点与共同的子列极限
`imp.uniform-compact` · 推出 · strong 边 · 根 `../`

`thm.metric-compact-equiv` 紧的三个等价刻画 + `def.uniform-continuity` 一致连续 + `def.metric-continuity` 度量空间的连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续

1. $X$ 紧 $\implies$ 列紧，故 $\{x_n\}$ 有子列 $x_{n_k} \to x^{*} \in X$。
2. 由 $d(x_{n_k}, x_{n_k}') < 1/n_k \to 0$ 与三角不等式，$x_{n_k}' \to x^{*}$ 也成立。
3. $f$ 在 $x^{*}$ 连续，所以 $f(x_{n_k}) \to f(x^{*})$ 且 $f(x_{n_k}') \to f(x^{*})$。
4. 于是 $\rho(f(x_{n_k}), f(x_{n_k}')) \le \rho(f(x_{n_k}), f(x^{*})) + \rho(f(x^{*}), f(x_{n_k}')) \to 0$，与它恒 $\ge \varepsilon_0$ 矛盾。

由 Heine–Borel 定理，闭区间 $[a,b]$ 是紧度量空间；实值或复值函数取 $\rho(u,v)=|u-v|$，即得特别情形。∎

> 这一证明需要紧度量空间中的序列有收敛子列。值域只用到距离的三角不等式。
