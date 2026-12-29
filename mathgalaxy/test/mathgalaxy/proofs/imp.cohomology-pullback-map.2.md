# 拉回截面后再作内射替代
`imp.cohomology-pullback-map` · 推出 · strong 边 · 根 `../`

`prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `def.sheaf-cohomology` 层上同调 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 → `prop.cohomology-functoriality` 上同调的函子性

$$\Gamma(X',I^\bullet)\to\Gamma(f^{-1}X',f^{-1}I^\bullet)\to\Gamma(f^{-1}X',J^\bullet).$$
由`prop.hom-k-eq-hom-d`，指向下有界内射复形的导出态射由唯一同伦类表示，源无需内射。因此比较两次替代时，先取第一对内射替代之间代表恒等的同伦等价，再在逆像后取第二对之间相应的同伦等价。由唯一性，比较方块的两个复合代表同一导出态射，故同伦。逆像和截面均保持同伦。取上同调得到与

> 续见 proofs/imp.cohomology-pullback-map.3.md
