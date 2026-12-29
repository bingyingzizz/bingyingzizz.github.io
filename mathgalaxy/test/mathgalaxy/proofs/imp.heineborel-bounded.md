# 用开覆盖证明像集紧，再由 Heine–Borel 定理得有界性
`imp.heineborel-bounded` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.subspace-topology` 子空间拓扑 + `prop.metric-continuity-equiv` 度量连续与拓扑连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界

若 $X$ 为空，取 $M=0$ 即可。否则，任取 $f(X)$ 的开覆盖。由 `def.subspace-topology`，覆盖中的集合可写作 $f(X)\cap U_i$，其中 $U_i$ 在 $\mathbb R$ 中开。由 `prop.metric-continuity-equiv`，$f^{-1}(U_i)$ 在 $X$ 中开，且这些原像覆盖 $X$。

由 `def.compact`，有限多个原像已覆盖 $X$，所以对应的 $f(X)\cap U_i$ 覆盖 $f(X)$。于是 $f(X)$ 紧。对实数集 $f(X)$ 应用 `cor.heine-borel` 知它有界，即存在 $M$ 使每个 $x\in X$ 都满足 $|f(x)|\le M$。

> Heine–Borel 定理用于实数中的像集，定义域可以是任意紧度量空间。
