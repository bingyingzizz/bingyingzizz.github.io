# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

$$\|g(y) - g(y_{0}) - L^{-1}(y - y_{0})\| = \|L^{-1}\bigl( L(x - x_{0}) - (f(x) - f(x_{0})) \bigr)\| \le 2\varepsilon\|x - x_{0}\| \le 4\varepsilon\|y - y_{0}\|.$$

故 $Dg(y_{0}) = L^{-1} = Df(g(y_{0}))^{-1}$。

**⑧ $Dg$ 连续。** 无限维里没有行列式与伴随矩阵，求逆的连续性用算子范数的估计：对 $S = Df(x)$、$S' = Df(x')$（$x, x' \in \overline{B}_{r}$，由 ③ 两者的逆范数 $\le 2$），

> 续见 proofs/imp.inverse-function-banach.10.md
