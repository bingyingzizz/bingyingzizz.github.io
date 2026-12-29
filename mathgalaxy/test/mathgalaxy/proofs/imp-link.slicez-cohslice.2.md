# 将下有界内射消解拉回切片并比较截面
`imp-link.slicez-cohslice` · 推出 · strong 边 · 根 `../`

`prop.slice-shriek-z` 切片左伴随作用于常整数群层 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 → `prop.cohomology-slice-identification` 切片的整体上同调与对象上的上同调

界内射消解 $M^\bullet\to I^\bullet$。由拓扑斯态射的阿贝尔层伴随，$j^{-1}$ 正合，故保持拟同构。它的左伴随 $j_!$ 也正合，故由 `prop.right-adjoint-injective`，$j^{-1}I^\bullet$ 是 $j^{-1}M^\bullet$ 的内射消解。逐项使用上述自然同构，再取上同调即

> 续见 proofs/imp-link.slicez-cohslice.3.md
