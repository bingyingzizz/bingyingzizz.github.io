# 取单对象范畴并反转全部态射
`imp.monoid-group-completion-localization` · 推出 · strong 边 · 根 `../`

`prop.localization-paths` 小范畴的局部化存在 + `def.category-of-monoids` 幺半群范畴 + `def.category-of-groups` 群范畴 Grp + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

在容纳幺半群底集的宇宙中，令 $BM$ 是单对象范畴，其自态射幺半群为 $M$，复合按幺半群乘法。取 $W=\operatorname{Mor}(BM)$，由 `prop.localization-paths` 存在保持对象的局部化 $\gamma:BM\to BM[W^{-1}]$。它的任意箭头都是 $\gamma(m)$ 与其逆的有限复合，故都可逆。其唯一对象的自态射构成群 $L$，且 $\gamma$ 给出幺半群同态 $\eta:M\to L$。

> 续见 proofs/imp.monoid-group-completion-localization.2.md
