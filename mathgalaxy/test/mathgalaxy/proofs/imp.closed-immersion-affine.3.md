# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**(A) 基本开集上的截面。** 设 $X=\operatorname{Spec}B$，$h\in B$。自然映射 $B_h\to\mathcal O_X(D(h))$ 是同构。由 `thm.localization-prime-correspondence`，$D(h)$ 的点就是 $B_h$ 的素理想，基本开集和各点的局部化也相互对应，所以只需证明 $h=1$ 的情形。

> 续见 proofs/imp.closed-immersion-affine.4.md
