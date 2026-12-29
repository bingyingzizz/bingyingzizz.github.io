# 逐点取内射消解，直接验证各项无环
`imp.godement-exact-direct` · 推出 · strong 边 · 根 `../`

`def.godement-resolution` Godement 消解 + `prop.stalk-separated` 茎与分离预层 + `def.flabby-sheaf` 松弛层 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.skyscraper-injective` 天际线层是内射层 + `thm.derived-long-exact` 导出函子的长正合列 + `cor.section-functor-limits` 截面函子保小极限 + `ax.choice` 选择公理 → `prop.godement-resolution-acyclic` Godement 消解计算层上同调

**各项无环。** 由 `thm.mod-enough-injectives`，对每个点的茎 $Q^q_x$ 取阿贝尔群内射消解 $I_x^\bullet$，对各项取该点处的天际线层再按点取积。由 `prop.skyscraper-injective` 及逐分量延拓，所得各项都是内射层。在任一开集 $U$ 上，这个增广复形的截面就是 $x\in U$ 的上述增广消解的积，由 `ax.choice` 逐分量选取原像即知正合。故这给出 $C^q$ 的内射消解，取整

> 续见 proofs/imp.godement-exact-direct.3.md
