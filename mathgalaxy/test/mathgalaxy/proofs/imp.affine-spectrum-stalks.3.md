# 用邻域上的分式还原茎
`imp.affine-spectrum-stalks` · 推出 · strong 边 · 根 `../`

`def.affine-spectrum` 仿射谱 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.prime-ideal` 素理想 + `def.local-ring` 局部环 + `def.locally-ringed-space` 局部环空间 + `def.ringed-space` 环空间 → `prop.affine-spectrum-stalks` 仿射谱的茎

**取值。** 同一芽的代表在该点有相同的值，取值保持运算。每个 $a/b\in R_{\mathfrak p}$ 都来自 $D(b)$ 上的同名截面，故取值满射。若两个芽取值相同，在共同邻域内分别写成 $a/b,c/d$。分式相等意味着存在 $t\notin\mathfrak p$ 使 $t(ad-bc)=0$。把邻域再与 $D(tbd)$ 相交，此处每一点上两分式都相等，故两芽相同。

> 续见 proofs/imp.affine-spectrum-stalks.4.md
