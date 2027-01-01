# 在有限积上检验群运算与伴随
`imp.abelian-sheafification-exact` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.exact-functor` 正合函子 + `def.abelian-presheaf` 阿贝尔群预层 + `def.additive-functor` 加法函子 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.abelian-sheafification-exact` 阿贝尔层化的正合性

记集合值层化为 $\sharp$。它保持有限极限，特别是终对象和二元积。对阿贝尔群预层 $P$（此处 $P^\sharp$ 表示先遗忘为集合值预层再层化），把零元、取负、加法以及表示群公理的交换图一起层化。由于 $(P\times P)^\sharp\cong P^\sharp\times P^\sharp$，这些运算使 $P^\sharp$ 成为集合层范畴中的阿贝尔群对象，因而给出阿贝尔层 $aP$。同样处理同态，便得到函子。两同态的和由配对后复合加法得到，故 $a$ 保加法。

> 续见 proofs/imp.abelian-sheafification-exact.2.md
