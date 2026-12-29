# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**识别逆像。** 若 $\mathfrak p\in C$，$A_{\mathfrak p}$ 是 $Z$ 的一个茎，因而非零。若 $\mathfrak p\notin C$，它为零。另一方面，$(R/I)_{\mathfrak p}\ne0$ 当且仅当 $I\subseteq\mathfrak p$。所以 $C=V(I)$。由上一方向的计算，$\operatorname{Spec}(R/I)\to V(I)$ 也是同胚。在这个识别下，

> 续见 proofs/imp.closed-immersion-affine.26.md
