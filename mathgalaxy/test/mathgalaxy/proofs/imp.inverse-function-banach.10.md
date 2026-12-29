# 同一套证明换到 Banach 空间（多一步 Neumann 级数）
`imp.inverse-function-banach` · 推出 · strong 边 · 根 `../`

`prop.frechet-calculus` Fréchet 导数的基本性质 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `def.banach-space` Banach 空间 + `def.bounded-operator` 有界线性算子 + `thm.neumann-series` Neumann 级数 + `thm.banach-fixed-point` 压缩映射原理 → `thm.inverse-function-banach` 逆映射定理（Banach 版）

$$S^{-1} - S'^{-1} = S^{-1}(S' - S)S'^{-1}, \qquad \|S^{-1} - S'^{-1}\| \le 4\|S' - S\|.$$

因 $Df$ 与 $g$ 连续，$Dg = (Df \circ g)^{-1}$ 连续，所以 $g \in C^{1}$。回到原来的 $f$（① 的复合）即得定理。$\blacksquare$

> 有界逆定理保证基点处有界线性双射的逆有界。Neumann 级数进一步给出邻域内导数可逆性及逆算子范数的统一估计。
