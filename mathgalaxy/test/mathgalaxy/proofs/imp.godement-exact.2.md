# 从各点的芽得到松弛消解，再用无环消解计算
`imp.godement-exact` · 推出 · strong 边 · 根 `../`

`def.godement-resolution` Godement 消解 + `prop.stalk-separated` 茎与分离预层 + `def.flabby-sheaf` 松弛层 + `prop.flabby-sheaf-acyclic` 松弛层无环 + `prop.acyclic-resolution-computation` 零调消解计算导出函子 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `def.sheaf-cohomology` 层上同调 → `prop.godement-resolution-acyclic` Godement 消解计算层上同调

**计算上同调。** 由 `prop.flabby-sheaf-acyclic`，$H^i(X,C^q)=0$（$i>0$）。由 `cor.section-functor-limits`，整体截面函子左正合。由 `thm.pushforward-enough-injectives`，阿贝尔层范畴有足够多内射对象。因此 $C^\bullet$ 是 $\mathcal F$ 的对整体截面函子无环的消解，由 `prop.acyclic-resolution-computation` 得 $H^q(X,\mathcal F)\cong H^q(\Gamma(X,C^\bullet))$。
