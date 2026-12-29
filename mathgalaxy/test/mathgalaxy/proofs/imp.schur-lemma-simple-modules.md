# 核与像是子模，单模只有 0 与自身
`imp.schur-lemma-simple-modules` · 推出 · strong 边 · 根 `../`

`def.simple-module` 单模 + `def.module-hom` 模同态 + `prop.module-kernel-image` 核与像的子模性质 + `def.division-ring` 除环 → `thm.schur-lemma-simple-modules` 单模的 Schur 引理

**(1) 非零同态。** 设 $h:M\to N$ 是模同态且 $h\ne0$。核 $\ker h$ 与像 $\operatorname{im}h$ 都是子模。核不等于 $M$，由 $M$ 的单性得 $\ker h=0$。像非零，由 $N$ 的单性得 $\operatorname{im}h=N$。若 $h(x)=h(y)$，则 $x-y\in\ker h$，故 $x=y$。因此 $h$ 是双射。

对 $x,y\in N$ 与 $a\in R$，由 $h$ 的线性有 $h(ah^{-1}(x)+h^{-1}(y))=ax+y$，故 $h^{-1}(ax+y)=ah^{-1}(x)+h^{-1}(y)$。逆映射也是模同态，所以 $h$ 是同构。若 $M\not\cong N$，便有 $\operatorname{Hom}_R(M,N)=0$。

> 续见 proofs/imp.schur-lemma-simple-modules.2.md
