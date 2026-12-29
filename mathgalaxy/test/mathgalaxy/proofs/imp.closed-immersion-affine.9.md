# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**(B) 仿射谱之间的态射。** 设 $g:\operatorname{Spec}A\to\operatorname{Spec}R$ 是概形态射，$\varphi:R\to A$ 是整体截面上的映射。若 $g(\mathfrak q)=\mathfrak p$，茎映射 $R_{\mathfrak p}\to A_{\mathfrak q}$ 是局部同态且与 $\varphi$ 相容，所以 $\mathfrak p=\varphi^{-1}(\mathfrak q)$。由局部化的泛性质

> 续见 proofs/imp.closed-immersion-affine.10.md
