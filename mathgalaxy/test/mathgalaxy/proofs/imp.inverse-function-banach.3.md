# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

**② 一个小球。** $D\Phi$ 连续，故存在 $r > 0$，闭球 $\overline{B}_{r} \subseteq U$ 且 $\|D\Phi(x)\| \le \frac12$（$\|x\| \le r$）。

**③ $Df(x)$ 处处拓扑可逆（Neumann 级数）。** $\|x\| \le r$ 时 $Df(x) = I - D\Phi(x)$，$\|D\Phi(x)\| \le \frac12 < 1$。由 `thm.neumann-series`，$Df(x)$ 可逆，逆有界：

$$Df(x)^{-1} = \sum_{k \ge 0} D\Phi(x)^{k}, \qquad \|Df(x)^{-1}\| \le \frac{1}{1 - 1/2} = 2.$$

> 续见 proofs/imp.inverse-function-banach.4.md
