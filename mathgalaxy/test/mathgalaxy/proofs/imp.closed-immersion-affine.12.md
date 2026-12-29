# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

**(ii) 推出 (i)。** 取覆盖中的 $U=\operatorname{Spec}R$，写 $i^{-1}(U)=\operatorname{Spec}A$，设 $\varphi:R\to A$ 满，核为 $I$。由 (B)，$i$ 在此由 $\varphi$ 诱导。取原像给出 $A$ 的素理想与 $R$ 中包含 $I$ 的素理想之间的双射。后者组成的集合 $V(I)$ 是各 $D(f)$（$f\in I$）之并的补集，因

> 续见 proofs/imp.closed-immersion-affine.13.md
