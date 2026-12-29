# 逐点取内射消解，直接验证各项无环
`imp.godement-exact-direct` · 推出 · strong 边 · 根 `../`

`def.godement-resolution` Godement 消解 + `prop.stalk-separated` 茎与分离预层 + `def.flabby-sheaf` 松弛层 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.skyscraper-injective` 天际线层是内射层 + `thm.derived-long-exact` 导出函子的长正合列 + `cor.section-functor-limits` 截面函子保小极限 + `ax.choice` 选择公理 → `prop.godement-resolution-acyclic` Godement 消解计算层上同调

按点给出的截面族唯一粘合，所以 $C^q$ 是层。开集上的截面可在其余各点补零，故 $C^q$ 松弛。芽处处为零的截面由 `prop.stalk-separated` 为零，因此 $u_q$ 是单态射，得到短正合列
$$0\to Q^q\xrightarrow{u_q}C^q\xrightarrow{v_q}Q^{q+1}\to0.$$
于是 $\ker d^q=\ker v_q=\operatorname{im}u_q$，对 $q>0$ 这就是 $\operatorname{im}d^{q-1}$，从而增广复形正合。

> 续见 proofs/imp.godement-exact-direct.2.md
