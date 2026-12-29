# 用余等化合并代表元
`imp.filtered-exact` · 推出 · strong 边 · 根 `../`

`prop.limit-construction` 极限的构造 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.category-of-sets` 集合范畴 Set + `def.limit` 极限/余极限 + `def.commutative-diagram` 图（指标函子） + `def.filtered-category` 滤过范畴 → `prop.filtered-exact` 滤过余极限正合

设 $I$ 是小滤过范畴，$X : I \to \mathbf{Set}$。在 $\coprod_{i} X_{i}$ 上定义：$x \in X_{i}$ 与 $x' \in X_{j}$ 等价，当且仅当有 $\alpha : i \to k$、$\beta : j \to k$ 使 $\alpha x = \beta x'$。传递性需要滤过性的两条：两个见证阶段先取公共上界，再把中间对象到上界的两条平行态射余等化。自反性由恒等箭头给出，对称性由交换两条见证箭头给出。各阶段到商集的映射组成余锥，而任一余锥在等价代表上取值相同，故唯一经商集分解。因此商集就是 $\varinjlim X_{i}$。将 $\mathbf{Set}^I$ 看作 $I^{\mathrm{op}}$ 上的预层范畴，由 `thm.presheaf-limits-colimits` 

> 续见 proofs/imp.filtered-exact.2.md
