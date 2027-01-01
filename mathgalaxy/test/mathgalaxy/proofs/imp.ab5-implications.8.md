# 构造不能同时局部提升的截面族
`imp.ab5-implications` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-complete` Grothendieck 范畴的完备性 + `def.ab-axioms` Grothendieck 的 AB 公理 + `def.abelian-sheaf` 阿贝尔层 + `thm.sheafification` 层化 + `prop.stalk-of-sheafification` 层化不改变茎 + `prop.ab-limits-forgetful` Ab(C) 的极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.ab5-implications` 拓扑斯上阿贝尔层的 AB 公理

第二分量局部常值且在原点为零，只能恒为零。第一分量就须恒为 $1$，这要求该区间包含在所有 $V_j$ 中，矛盾。故积在原点的茎上不满，余核非零（层化不改变茎），AB4* 失败。

> 续见 proofs/imp.ab5-implications.9.md
