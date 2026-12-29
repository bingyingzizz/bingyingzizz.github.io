# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

取整体截面 $s$。它在每点附近是分式 $a/b$，再取含于该邻域的基本开集 $D(c)\subseteq D(b)$。此时 $b$ 在 $B_c$ 中不属于任何素理想，因而是单位，故有 $e\in B$ 和 $m\ge1$ 使 $c^m=eb$。于是 $s$ 在 $D(c)=D(c^m)$ 上等于 $ae/c^m$。改记分子和分母，得到一族 $a_k,c_k$，使各 $D(c_k)$ 覆盖

> 续见 proofs/imp.closed-immersion-affine.6.md
