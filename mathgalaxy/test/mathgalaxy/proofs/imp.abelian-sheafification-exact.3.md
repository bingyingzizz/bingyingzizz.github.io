# 在有限积上检验群运算与伴随
`imp.abelian-sheafification-exact` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.exact-functor` 正合函子 + `def.abelian-presheaf` 阿贝尔群预层 + `def.additive-functor` 加法函子 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.abelian-sheafification-exact` 阿贝尔层化的正合性

在阿贝尔群预层和阿贝尔层中，有限极限都可以先取底集合的极限，再逐分量定义群运算。事实上，匹配族逐分量粘合，极限的投影联合确定每个元素，故群运算及同态的泛性质都成立。于是集合值层化保持有限极限给出 $a$ 保持有限极限。由右伴随保极限的对偶，左伴随 $a$ 保持小余极限。具体地，由 `thm.functor-category-pointwise-limits`，先在阿贝尔群预层中逐对象取阿贝尔群的余极限，即把各群的直和除以由图中箭

> 续见 proofs/imp.abelian-sheafification-exact.4.md
