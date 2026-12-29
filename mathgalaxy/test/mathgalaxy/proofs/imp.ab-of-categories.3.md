# 逐一解释结构映射，群范畴用交换律论证
`imp.ab-of-categories` · 推出 · strong 边 · 根 `../`

`def.abelian-group-object` 阿贝尔群对象 + `def.category-of-groups` 群范畴 Grp + `def.topo-ab-group` 拓扑阿贝尔群 + `def.lie-group` Lie 群 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `def.condensed-set` 凝聚态集 → `ex.ab-of-categories` Ab(C) 的例子

预层的有限积逐点计算，故每个取值成为阿贝尔群。结构映射的自然性正是各限制映射保持群运算。反过来，逐点给出的运算也因此拼成自然变换，态射同样逐点判定。凝聚态集为给定测试景上的集合值层，在该景应用 `thm.abelian-sheaf-equiv` 即得凝聚态情形。
