# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

**① 化归。** 令 $\widetilde f(x) := A^{-1}\bigl( f(a + x) - f(a) \bigr)$，它定义在 $0$ 的邻域上，取值于 $E$（$A^{-1}$ 有界），是 $C^{1}$，$\widetilde f(0) = 0$，$D\widetilde f(0) = A^{-1}A = I$。平移与有界可逆线性映射不影响结论，所以只需对 $E = F$、$a = 0$、$f(0) = 0$、$Df(0) = I$ 证明。记 $\Phi := \mathrm{id} - f$，则 $\Phi(0) = 0$，$D\Phi(0) = 0$。

> 续见 proofs/imp.inverse-function-banach.3.md
