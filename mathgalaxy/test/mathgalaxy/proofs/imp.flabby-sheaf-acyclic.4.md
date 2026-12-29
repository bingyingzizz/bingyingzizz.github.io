# 用 Zorn 引理取极大提升，再作维数转移
`imp.flabby-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`def.flabby-sheaf` 松弛层 + `def.sheaf` 层 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `lem.zorn` Zorn 引理 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `prop.flabby-sheaf-acyclic` 松弛层无环

**正次上同调消失。** 由 `thm.pushforward-enough-injectives` 取单射 $A\hookrightarrow I$ 到内射层，令 $C=I/A$。由 `prop.injective-sheaf-flabby`，$I$ 松弛，故 $C$ 松弛，且 $I(U)\to C(U)$ 满。内射层以自身为内射消解，所以 $H^n(U,I)=0$（$n\ge1$）。由 `thm.derived-long-exact` 得
$$H^1(U,A)\cong\operatorname{coker}(I(U)\to C(U))=0,\qquad H^{n+1}(U,A)\cong H^n(U,C)\quad(n\ge1).$$
对 $n$ 归纳，同时对所有松弛层进行，便得第三条。
