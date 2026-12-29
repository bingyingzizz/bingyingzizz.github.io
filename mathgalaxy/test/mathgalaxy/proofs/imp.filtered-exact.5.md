# 用余等化合并代表元
`imp.filtered-exact` · 推出 · strong 边 · 根 `../`

`prop.limit-construction` 极限的构造 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.category-of-sets` 集合范畴 Set + `def.limit` 极限/余极限 + `def.commutative-diagram` 图（指标函子） + `def.filtered-category` 滤过范畴 → `prop.filtered-exact` 滤过余极限正合

**等化子。** 设 $E_{i} = \{x \in X_{i} \mid f_{i}x = g_{i}x\}$。$\varinjlim E_{i} \to \varinjlim X_{i}$ 单：两个元素在某阶段相等时仍落在 $E$ 中。若 $[x]$ 满足 $[f x] = [g x]$，则有 $\alpha, \beta : i \to k$ 使 $\alpha f x = \beta g x$；取 $w : k \to l$ 使 $w\alpha = w\beta =: \gamma$，得 $f(\gamma x) = \gamma f x = \gamma g x = g(\gamma x)$，故 $\gamma x \in E_{l}$ 且代表 $[x]$。

因此 $\varinjlim : \mathbf{Set}^{I} \to \mathbf{Set}$ 保有限极限。$\blacksquare$
