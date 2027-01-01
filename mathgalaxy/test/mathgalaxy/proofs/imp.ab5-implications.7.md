# 构造不能同时局部提升的截面族
`imp.ab5-implications` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-complete` Grothendieck 范畴的完备性 + `def.ab-axioms` Grothendieck 的 AB 公理 + `def.abelian-sheaf` 阿贝尔层 + `thm.sheafification` 层化 + `prop.stalk-of-sheafification` 层化不改变茎 + `prop.ab-limits-forgetful` Ab(C) 的极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.ab5-implications` 拓扑斯上阿贝尔层的 AB 公理

再在实直线 $Y$ 上记局部常值整数函数层为 $C$，$C_U$ 为在开集 $U$ 外为零的子层。取 $V_j=(-1/j,1/j)$ 和 $W=Y\setminus\{0\}$。加法 $C_{V_j}\oplus C_W\to C$ 局部满射，因而是满态射。但它们的积不能在原点附近提升全为 $1$ 的截面。否则可限制到包含原点的开区间；在其上

> 续见 proofs/imp.ab5-implications.8.md
