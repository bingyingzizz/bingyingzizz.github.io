# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

令 $W := B_{r/2}(0)$，$V := B_{r}(0) \cap f^{-1}(W)$（开集）。⑤ 说明 $f|_{V} : V \to W$ 是双射，逆记为 $g$。

**⑥ $g$ 连续。** 由 ④，$\|g(y) - g(y')\| \le 2\|y - y'\|$。所以 $f|_{V} : V \to W$ 是同胚。

> 续见 proofs/imp.inverse-function-banach.8.md
