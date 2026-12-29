# 把消解截成短正合列并逐次移维
`imp.acyclic-resolution-computation` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.cohomology` 同调 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-criterion` 左正合性的判据 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.acyclic-resolution-computation` 零调消解计算导出函子

将对象视为集中于零次的复形，并由 `prop.left-exact-iff-R0` 把长列中的 $R^0F$ 自然地换成 $F$。由`thm.derived-long-exact`及`def.f-acyclic`，$F(I^j)\to F(Z^{j+1})$ 的余核是 $R^1F(Z^j)$，且对 $r\ge1$ 有 $R^rF(Z^{j+1})\cong R^{r+1}F(Z^j)$。故 $n>0$ 时，第 $n$ 次上同调正是 $R^1F(Z^{n-1})$，反复使用后一同构便得到 $R^nF(M)$。
