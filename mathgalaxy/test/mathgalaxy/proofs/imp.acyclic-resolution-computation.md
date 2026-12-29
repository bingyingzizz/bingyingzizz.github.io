# 把消解截成短正合列并逐次移维
`imp.acyclic-resolution-computation` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.cohomology` 同调 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-criterion` 左正合性的判据 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.acyclic-resolution-computation` 零调消解计算导出函子

记 $Z^j=\ker(I^j\to I^{j+1})$，于是 $Z^0\cong M$，并有短正合列 $0\to Z^j\to I^j\to Z^{j+1}\to0$。由 `prop.left-exact-criterion`，$F$ 保持核，故 $F(I^\bullet)$ 第 $j$ 次的核是 $F(Z^j)$。$F(I^\bullet)$ 从零次开始，所以 $H^0(F(I^\bullet))\cong F(M)$，由 `prop.left-exact-iff-R0` 这就是 $R^0F(M)$。

> 续见 proofs/imp.acyclic-resolution-computation.2.md
