# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**环映射满。** 对 $\mathfrak p\in U$，在 $h\notin\mathfrak p$ 上按 `def.stalk` 取滤过余极限，得到 $(i_*\mathcal O_Z)_{\mathfrak p}\cong A_{\mathfrak p}$，其中 $A_{\mathfrak p}$ 是 $R$-模 $A$ 的局部化。由闭浸入的定义，$R_{\mathfrak p}\to A_{\mathfrak p}$ 对每个 $\mathfrak p$ 都满。于是 $\varphi$ 的余核

> 续见 proofs/imp.closed-immersion-affine.24.md
