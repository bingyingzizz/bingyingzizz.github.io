# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

和最后的断言。 进一步，在 $D(h)$ 上，$\mathcal O_U\to i_*\mathcal O_Z$ 的截面映射为 $R_h\to (R/I)_h$，由 `thm.module-localization-exact`，其核为 $I_h$。基本开集构成拓扑基，所有 $I_h$ 都由 $I$ 中的截面局部生成，故核理想层在 $U$ 上由这些截面生成。这证明 Stacks 一般局部环空间定

> 续见 proofs/imp.closed-immersion-affine.28.md
