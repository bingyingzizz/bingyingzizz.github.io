# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

**⑤ 用压缩映射原理证明满射。** 取 $y \in F = E$、$\|y\| < r/2$，令 $T_{y}(x) := y + \Phi(x)$。$T_{y}(x) = x \iff f(x) = y$。对 $x \in \overline{B}_{r}$：$\|T_{y}(x)\| \le \|y\| + \|\Phi(x) - \Phi(0)\| \le r/2 + r/2 = r$，所以 $T_{y}$ 把 $\overline{B}_{r}$ 映到自身；由 ④ 它是系数 $\frac12$ 的压缩，而闭球在 Banach 空间里完备，故 `thm.banach-fixed-point` 给出唯一的 $x \in \overline{B}_{r}$ 使 

> 续见 proofs/imp.inverse-function-banach.6.md
