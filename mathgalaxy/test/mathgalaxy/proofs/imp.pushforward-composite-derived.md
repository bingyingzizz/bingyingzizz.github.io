# 直像保内射与复合函子谱序列
`imp.pushforward-composite-derived` · 推出 · strong 边 · 根 `../`

`prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `cor.grothendieck-spectral` Grothendieck 谱序列 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 → `prop.derived-pushforward-composition` 推前的复合

逆像正合，故由`prop.right-adjoint-injective`，$f_*$ 把内射对象送到内射对象：单射经逆像仍单，可在源拓扑斯中延拓映射。取下有界内射替代 $I^\bullet$，则 $f_*I^\bullet$ 逐项内射，可直接计算第二个右导出函子。由 $f'_*f_*I^\bullet\cong(f'\circ f)_*I^\bullet$ 得自然同构。对单层 $M$，两个直像均左正合，且 $f_*$ 将内射对象送到 $f'_*$ 的无环对象，故可应用`cor.grothendieck-spectral`。
