# 构造不能同时局部提升的截面族
`imp.ab5-implications` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-complete` Grothendieck 范畴的完备性 + `def.ab-axioms` Grothendieck 的 AB 公理 + `def.abelian-sheaf` 阿贝尔层 + `thm.sheafification` 层化 + `prop.stalk-of-sheafification` 层化不改变茎 + `prop.ab-limits-forgetful` Ab(C) 的极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.ab5-implications` 拓扑斯上阿贝尔层的 AB 公理

开集商群预层的层化，该层化为零恰当且仅当每个局部商截面经覆盖后为零。因此 $\varinjlim_{(n_j)}\prod_j A_{j n_j}\to\prod_j B$ 的像在 $p$ 附近只能由某一组 $(n_j)$ 局部给出。全为 $1$ 的截面不在该局部像中，因为任何邻域都包含某一完整的第 $j$ 行，第 $j$ 坐标却在

> 续见 proofs/imp.ab5-implications.6.md
