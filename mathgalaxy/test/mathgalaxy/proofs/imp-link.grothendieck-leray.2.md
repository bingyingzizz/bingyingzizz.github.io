# 对推前内射复形应用超上同调谱序列
`imp-link.grothendieck-leray` · 推出 · strong 边 · 根 `../`

`prop.hypercohomology-spectral` 下有界复形的超上同调谱序列 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `def.sheaf-cohomology` 层上同调 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `thm.leray-spectral-sequence` Leray 谱序列

取下有界内射替代 $M^\bullet\to I^\bullet$。则 $K^\bullet=f_*I^\bullet$ 表示 $Rf_*M^\bullet$，而且自身逐项内射。对左正合加法函子 $G=\Gamma(X',-)$ 和 $K^\bullet$ 用 `prop.hypercohomology-spectral`。按 `def.sheaf-cohomology`，第二页就是
$$R^pG(H^q K^\bullet)=H^p(X',R^q f_*M^\bullet).$$
因 $K^\bullet$ 已是下有界内射

> 续见 proofs/imp-link.grothendieck-leray.3.md
