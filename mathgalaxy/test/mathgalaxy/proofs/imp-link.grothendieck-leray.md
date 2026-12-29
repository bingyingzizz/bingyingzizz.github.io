# 对推前内射复形应用超上同调谱序列
`imp-link.grothendieck-leray` · 推出 · strong 边 · 根 `../`

`prop.hypercohomology-spectral` 下有界复形的超上同调谱序列 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `def.sheaf-cohomology` 层上同调 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `thm.leray-spectral-sequence` Leray 谱序列

由 `thm.topos-abelian-grothendieck` 与 `prop.grothendieck-enough-injectives`，两边的阿贝尔层范畴都有足够多内射对象。由 `prop.topos-morphism-abelian-adjunction`，$f^{-1}$ 是 $f_*$ 的正合左伴随，故 `prop.right-adjoint-injective` 保证 $f_*$ 把内射层送到内射层。

> 续见 proofs/imp-link.grothendieck-leray.2.md
