# 拉回截面后再作内射替代
`imp.cohomology-pullback-map` · 推出 · strong 边 · 根 `../`

`prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `def.sheaf-cohomology` 层上同调 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 → `prop.cohomology-functoriality` 上同调的函子性

由 `thm.topos-abelian-grothendieck` 与 `prop.grothendieck-enough-injectives`，两边都有足够多内射对象。由 `thm.k-plus-injectives` 取下有界内射替代 $M^\bullet\to I^\bullet$。由`prop.topos-morphism-abelian-adjunction`中的逆像正合性，$f^{-1}M^\bullet\to f^{-1}I^\bullet$ 仍是拟同构。再取下有界内射替代 $f^{-1}I^\bullet\to J^\bullet$。将截面逐项拉回再复合，得到


> 续见 proofs/imp.cohomology-pullback-map.2.md
