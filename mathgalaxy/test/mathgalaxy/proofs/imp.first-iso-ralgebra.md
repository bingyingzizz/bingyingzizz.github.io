# 把双线性乘法一起传到商上
`imp.first-iso-ralgebra` · 推出 · strong 边 · 根 `../`

`thm.first-iso-algebra` 第一同构定理 + `prop.module-kernel-image` 核与像的子模性质 + `def.algebra-over-ring` 环上的代数 + `def.quotient-module` 商模 → `thm.first-iso-ralgebra` 代数的第一同构定理

将 $f$ 看作模同态，由模同态的核与像的性质知核与像均为子模。若 $x\in I$ 且 $a\in A$，则由 $f$ 保持乘法和 $B$ 中乘法的双线性，$f(ax)=f(a)f(x)=f(a)0=0$，同理 $f(xa)=0$，故核是双边理想。等式 $f(a)f(b)=f(ab)$ 说明像对乘法封闭。

> 续见 proofs/imp.first-iso-ralgebra.2.md
