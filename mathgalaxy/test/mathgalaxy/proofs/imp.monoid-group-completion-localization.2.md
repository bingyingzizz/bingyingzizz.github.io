# 取单对象范畴并反转全部态射
`imp.monoid-group-completion-localization` · 推出 · strong 边 · 根 `../`

`prop.localization-paths` 小范畴的局部化存在 + `def.category-of-monoids` 幺半群范畴 + `def.category-of-groups` 群范畴 Grp + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

对任意群 $H$，写 $BH$ 为其单对象范畴。每个幺半群同态 $f:M\to H$ 对应函子 $BM\to BH$，它自动把 $W$ 送到同构。局部化的泛性质使它唯一分解为 $BM[W^{-1}]\to BH$ 与 $\gamma$ 的复合；这个因子函子就是群同态 $\bar f:L\to H$，满足 $\bar f\circ\eta=f$。因此 $L$ 与 $\eta$ 给出所需的群化泛性质，特别地不要求 $\eta$ 单射。

> 续见 proofs/imp.monoid-group-completion-localization.3.md
