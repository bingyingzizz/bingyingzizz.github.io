# 对生成元的全部子对象作超限延拓
`imp.grothendieck-enough-injectives` · 推出 · strong 边 · 根 `../`

`def.grothendieck-category` Grothendieck 范畴 + `def.ab-axioms` Grothendieck 的 AB 公理 + `prop.generator-coproduct-epi` 生成元的余积刻画 + `def.projective-object` 投射 / 内射对象 + `lem.zorn` Zorn 引理 + `thm.recursion-wellorder` 超限递归 + `def.abelian-category` 阿贝尔范畴 + `lem.infinite-cardinal-square` 无限基数的平方 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `def.kernel-cokernel` 核与余核 + `def.fibered-product` 纤维积 / 纤维余积 + `def.subobject` 子对象 + `def.generator` 生成元集 + `def.product` 积 / 余积 + `def.limit` 极限/余极限 → `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射

**构造。** 取不小于 $G$ 的子对象数的无限基数 $\lambda$，令 $\kappa=\lambda^+$。由 `lem.infinite-cardinal-square`，这是正则基数，因为至多 $\lambda$ 个小于 $\kappa$ 的序数之并的势仍至多为 $\lambda$。按良序递归

> 续见 proofs/imp.grothendieck-enough-injectives.6.md
