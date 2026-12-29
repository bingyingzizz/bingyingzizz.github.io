# 对推前内射复形应用超上同调谱序列
`imp-link.grothendieck-leray` · 推出 · strong 边 · 根 `../`

`prop.hypercohomology-spectral` 下有界复形的超上同调谱序列 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `def.sheaf-cohomology` 层上同调 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `thm.leray-spectral-sequence` Leray 谱序列

复形，`prop.right-derived-construction` 允许用 $G K^\bullet$ 计算 $RG(K^\bullet)$。底集合层的伴随同构与加法相容，逐次给出
$$\Gamma(X',f_*I^\bullet)\cong\Gamma(f^{-1}X',I^\bullet).$$
自然性使它与微分交换，右边的第 $p+q$ 次上同调即为所求收敛目标。

> 当输入是单个层时，亦可直接使用 `cor.grothendieck-spectral`。
