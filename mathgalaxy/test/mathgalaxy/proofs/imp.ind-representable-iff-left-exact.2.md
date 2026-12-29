# 用稠密性定理与有限余极限证明三条等价
`imp.ind-representable-iff-left-exact` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `def.filtered-category` 滤过范畴 + `def.exact-functor` 正合函子 + `thm.density` 稠密性定理 + `prop.representable-preserves-limits` 可表函子保所有极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.filtered-exact` 滤过余极限正合 → `prop.ind-representable-iff-left-exact` ind-可表示即左正合

，再由 `prop.filtered-exact`，集合的滤过余极限与有限极限交换，故 $T$ 也具有此性质。
**(3) 推出 (2)。** 初始对象 $0$ 满足 $T(0)=*$，故指标非空。对 $(X,x),(Y,y)$，$T(X\sqcup Y)\cong T(X)\times T(Y)$ 给出一个限制为 $x,y$ 的元素，连同两支含入构成共同目标。对平行箭头 $f,g:(X,x)\rightrightarrows(Y,y)$，取 $\mathcal C$ 中的余等化子 $q:Y\to Q$。由左正合性，$T(q):T(Q)\to T(Y)$ 是 $T(f)$ 与 $T(g)$ 的等化子

> 续见 proofs/imp.ind-representable-iff-left-exact.3.md
