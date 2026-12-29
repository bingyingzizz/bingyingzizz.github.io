# 两列距离趋于零的点与共同的子列极限
`imp.uniform-compact` · 推出 · strong 边 · 根 `../`

`thm.metric-compact-equiv` 紧的三个等价刻画 + `def.uniform-continuity` 一致连续 + `def.metric-continuity` 度量空间的连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续

反证。设 $f$ 在紧度量空间 $X$ 上连续但不一致连续。则存在 $\varepsilon_0 > 0$，使对每个 $\delta > 0$ 都能找到两点距离小于 $\delta$、函数值却相差至少 $\varepsilon_0$：

即：对每个 $n$ 都能在 $X$ 中取到两点，同时满足下面两个条件 ——

$$d(x_n, x_n') < \frac{1}{n}, \qquad \rho(f(x_n), f(x_n')) \ge \varepsilon_0$$

> 续见 proofs/imp.uniform-compact.2.md
