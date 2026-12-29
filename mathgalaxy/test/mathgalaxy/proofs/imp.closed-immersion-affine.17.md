# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**(i) 推出 (iii)。** 设 $U=\operatorname{Spec}R$ 是 $Y$ 的仿射开集。记 $W=i^{-1}(U)$，$A=\mathcal O_Z(W)$，$\varphi:R\to A$ 为截面环映射。对 $h\in R$ 记 $W_h=i^{-1}(D(h))$。茎映射是局部同态，故 $W_h$ 由 $h$ 的像在茎中为单位的点组成。设 $C=i(Z)\cap U$，它在 $U$ 中闭，且 $W\to C$ 是同胚。

> 续见 proofs/imp.closed-immersion-affine.18.md
