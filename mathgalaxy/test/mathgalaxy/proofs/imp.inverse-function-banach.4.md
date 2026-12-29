# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

**④ $\Phi$ 在球上是压缩。** 由 `prop.frechet-calculus` 的中值估计，闭球凸且球上导数的算子范数至多为 $1/2$，故 $\|\Phi(x)-\Phi(y)\|\le\|x-y\|/2$。由此 $\|f(x) - f(y)\| \ge \|x - y\| - \|\Phi(x) - \Phi(y)\| \ge \frac12\|x - y\|$，所以 $f$ 在 $\overline{B}_{r}$ 上**单射**。

> 续见 proofs/imp.inverse-function-banach.5.md
