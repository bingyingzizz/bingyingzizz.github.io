# 从自由作用和函数集得到两个伴随
`imp.forgetful-exactness-adjunction` · 推出 · strong 边 · 根 `../`

`thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.adjoint` 伴随函子 + `prop.limit-construction` 极限的构造 + `def.category-of-g-sets` G-集范畴 → `prop.forgetful-exactness` 遗忘函子的正合性

还须说明作用范畴中两种极限存在。小积带对角作用，等化子是等值子集；余积是不交并，余等化子商去由平行对生成的稳定等价关系。投影和分支嵌入分别检验积和余积的泛性质；取限制映射和商映射后的唯一分解仍等变。由积与等化子的构造及其对偶，所有小极限和小余极限都存在。于是用 $U$ 是右伴随得到保极限，用它是左伴随得到保余极限。阿贝尔群遗忘函子保小极限并不保二元余积，见 `prop.set-top-ab-complete`。两个零群的余积只有一个底集元素，但两个单点集的不交并有两个元素。∎
