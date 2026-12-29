# 用余等化合并代表元
`imp.filtered-exact` · 推出 · strong 边 · 根 `../`

`prop.limit-construction` 极限的构造 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.category-of-sets` 集合范畴 Set + `def.limit` 极限/余极限 + `def.commutative-diagram` 图（指标函子） + `def.filtered-category` 滤过范畴 → `prop.filtered-exact` 滤过余极限正合

**二元积。** 比较映射 $\varinjlim (X_{i} \times Y_{i}) \to \varinjlim X_{i} \times \varinjlim Y_{i}$ 满：两个代表元搬到公共上界。单：设 $(x, y)$（阶段 $i$）与 $(x', y')$（阶段 $j$）的两个分量分别相等，见证为 $u_{1} : i \to k$、$v_{1} : j \to k$（使 $u_{1}x = v_{1}x'$）与 $u_{2} : i \to m$、$v_{2} : j \to m$（使 $u_{2}y = v_{2}y'$）。取 $k, m$ 的上界 $n$，先用 $w : n \to p$ 余等化由 $i$ 出发的两条路径，再用 $w' : p \to q$ 余等化由 $j$ 出发的两条路径。得到单一的 $a : i \to q$、$b : j \to q$，它们既经过 $k$ 又经过 $m$，故 $ax = bx'$ 且 $ay = by'$。

> 续见 proofs/imp.filtered-exact.5.md
