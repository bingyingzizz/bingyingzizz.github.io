# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

**⑦ $g$ 可微且 $Dg = (Df \circ g)^{-1}$。** 固定 $y_{0} \in W$，$x_{0} = g(y_{0})$，$L := Df(x_{0})$，由 ③ 它拓扑可逆、$\|L^{-1}\| \le 2$。对 $\varepsilon > 0$，取 $\delta$ 使 $\|x - x_{0}\| < \delta$ 时 $\|f(x) - f(x_{0}) - L(x - x_{0})\| \le \varepsilon\|x - x_{0}\|$。由 ⑥，$y$ 靠近 $y_{0}$ 时 $x := g(y)$ 靠近 $x_{0}$，且 $\|x - x_{0}\| \le 2\|y - y_{0}\|$。于是

> 续见 proofs/imp.inverse-function-banach.9.md
