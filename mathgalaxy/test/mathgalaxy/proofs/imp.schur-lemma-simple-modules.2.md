# 核与像是子模，单模只有 0 与自身
`imp.schur-lemma-simple-modules` · 推出 · strong 边 · 根 `../`

`def.simple-module` 单模 + `def.module-hom` 模同态 + `prop.module-kernel-image` 核与像的子模性质 + `def.division-ring` 除环 → `thm.schur-lemma-simple-modules` 单模的 Schur 引理

**(2) 自同态环。** 取两个模同态 $f,g:M\to N$。由 $N$ 的加法交换律和左分配律，
$$(f-g)(ax+y)=a(f(x)-g(x))+f(y)-g(y)\qquad(x,y\in M,\ a\in R).$$
所以模同态对逐点相减封闭。零映射也是模同态，故这些映射按逐点加法组成阿贝尔群。

取 $N=M$。自同态的复合仍保持加法和左标量作用。复合满足结合律，左分配律由自同态的可加性给出，右分配律由逐点加法给出。乘法单位元 $\mathrm{id}_M$ 非零，因为单模 $M$ 非零。由 (1)，每个非零自同态都有双侧逆，故 $\operatorname{End}_R(M)$ 是除环。

> 续见 proofs/imp.schur-lemma-simple-modules.3.md
