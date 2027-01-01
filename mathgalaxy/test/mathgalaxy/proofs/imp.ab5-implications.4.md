# 构造不能同时局部提升的截面族
`imp.ab5-implications` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-complete` Grothendieck 范畴的完备性 + `def.ab-axioms` Grothendieck 的 AB 公理 + `def.abelian-sheaf` 阿贝尔层 + `thm.sheafification` 层化 + `prop.stalk-of-sheafification` 层化不改变茎 + `prop.ab-limits-forgetful` Ab(C) 的极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.ab5-implications` 拓扑斯上阿贝尔层的 AB 公理

阿贝尔群对象的积逐开集取（阿贝尔群对象极限的遗忘函子创建极限）；余极限为逐开集阿贝尔群预层余极限的阿贝尔层化（由 `prop.abelian-sheafification-exact` 的左伴随泛性质及 `thm.functor-category-pointwise-limits`）。在阿贝尔层中，满态射等价于局部满射：余核是逐

> 续见 proofs/imp.ab5-implications.5.md
