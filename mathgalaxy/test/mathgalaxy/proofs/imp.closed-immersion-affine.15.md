# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

再看茎。若 $y\notin i(Z)$，$i_*\mathcal O_Z$ 在 $y$ 的某个邻域上为零。若 $y=i(z)$ 对应 $\mathfrak p$，$z$ 对应 $\mathfrak q$，同胚性使 $(i_*\mathcal O_Z)_y=\mathcal O_{Z,z}=A_{\mathfrak q}$。其中每个元素可写成 $\varphi(a)/\varphi(b)$，$\varphi(b)\notin\mathfrak q$，因而 $b\notin\mathfrak p$，它是 $a/b$ 

> 续见 proofs/imp.closed-immersion-affine.16.md
