# 逐一解释结构映射，群范畴用交换律论证
`imp.ab-of-categories` · 推出 · strong 边 · 根 `../`

`def.abelian-group-object` 阿贝尔群对象 + `def.category-of-groups` 群范畴 Grp + `def.topo-ab-group` 拓扑阿贝尔群 + `def.lie-group` Lie 群 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `def.condensed-set` 凝聚态集 → `ex.ab-of-categories` Ab(C) 的例子

在群范畴中，记原群运算为并置，单位元为 $e$。内部单位是从平凡群出发的同态，只能选出 $e$。内部乘法 $\mu:G\times G\to G$ 也是群同态，故
$$\mu(x,y)=\mu(x,e)\mu(e,y)=xy,\qquad
\mu(x,y)=\mu(e,y)\mu(x,e)=yx.$$
这既证明交换性，也说明内部乘法由原运算唯一决定。内部逆元满足原群的逆元等式，故也由原群唯一决定。反过来，阿贝尔群的乘法与取逆都是群同态，且任意群同态保持这些运算。

> 续见 proofs/imp.ab-of-categories.3.md
