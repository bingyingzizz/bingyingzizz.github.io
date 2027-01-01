# 取值在预层范畴中正合
`imp.cohomology-presheaf-H` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.sheaf-cohomology` 层上同调 + `def.presheaf-valued` 取值一般的预层与层 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.cohomology-presheaf-H` 导出含入的逐点截面

由 `thm.topos-abelian-grothendieck` 与 `prop.grothendieck-enough-injectives`，阿贝尔层范畴有足够多内射对象。由 `thm.k-plus-injectives` 取下有界内射替代 $M^\bullet\to I^\bullet$。则 $R\mathcal H(M^\bullet)$ 由 $\mathcal H(I^\bullet)$ 表示。由 `thm.functor-category-pointwise-limits`，阿贝尔预层的核、余核逐对象计算，故在 $X$ 处取值正合，保持拟同构并与取上同调交换。取值所得复形 $I^\bullet(X)$ 正是 

> 续见 proofs/imp.cohomology-presheaf-H.2.md
