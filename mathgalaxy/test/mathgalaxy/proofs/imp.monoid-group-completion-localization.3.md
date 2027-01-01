# 取单对象范畴并反转全部态射
`imp.monoid-group-completion-localization` · 推出 · strong 边 · 根 `../`

`prop.localization-paths` 小范畴的局部化存在 + `def.category-of-monoids` 幺半群范畴 + `def.category-of-groups` 群范畴 Grp + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

把该唯一分解用于幺半群同态 $u:M\to M'$ 后与目标的群化映射复合，即唯一得到诱导的群同态；恒等和复合由唯一性保证。分解也自然于目标群的群同态，所以这些双射自然于两个变量，由 `def.adjoint` 得到群化的左伴随以及反射结论。
