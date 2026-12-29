# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**局部化与截面。** 对任意 $h\in R$，$W_{h_k}\cap W_h$ 是 $\operatorname{Spec}B_k$ 中由 $h$ 的像确定的基本开集。由 (A)，其截面环是 $(B_k)_h$。由 `thm.sheaf-descent` 的等化子条件，将两个限制映射作差，得到 $R$-模的正合列


> 续见 proofs/imp.closed-immersion-affine.21.md
