# 在有限积上检验群运算与伴随
`imp.abelian-sheafification-exact` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.exact-functor` 正合函子 + `def.abelian-presheaf` 阿贝尔群预层 + `def.additive-functor` 加法函子 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.abelian-sheafification-exact` 阿贝尔层化的正合性

头所给的关系生成的子群。限制映射尊重这些关系，故所得群组成阿贝尔群预层。再施行 $a$，由上述伴随便得到层中的余极限。因此 $a$ 保有限极限与有限余极限，按正合函子的定义，它是正合的。
