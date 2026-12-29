# 从各点的芽得到松弛消解，再用无环消解计算
`imp.godement-exact` · 推出 · strong 边 · 根 `../`

`def.godement-resolution` Godement 消解 + `prop.stalk-separated` 茎与分离预层 + `def.flabby-sheaf` 松弛层 + `prop.flabby-sheaf-acyclic` 松弛层无环 + `prop.acyclic-resolution-computation` 零调消解计算导出函子 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `def.sheaf-cohomology` 层上同调 → `prop.godement-resolution-acyclic` Godement 消解计算层上同调

**正合性。** 按点给出的截面族唯一粘合，所以 $C^q$ 是层。开集上的截面可在其余各点补零，故 $C^q$ 松弛。芽处处为零的截面由 `prop.stalk-separated` 为零，因此 $u_q$ 是单态射，得到短正合列
$$0\to Q^q\xrightarrow{u_q}C^q\xrightarrow{v_q}Q^{q+1}\to0.$$
因 $u_{q+1}$ 单，$\ker d^q=\ker v_q=\operatorname{im}u_q$。$q=0$ 时它是 $\mathcal F$ 的像。$q>0$ 时 $v_{q-1}$ 是满态射，它就是 $\operatorname{im}d^{q-1}$。故增广复形正合。

> 续见 proofs/imp.godement-exact.2.md
