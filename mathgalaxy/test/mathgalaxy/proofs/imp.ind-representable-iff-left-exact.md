# 用稠密性定理与有限余极限证明三条等价
`imp.ind-representable-iff-left-exact` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `def.filtered-category` 滤过范畴 + `def.exact-functor` 正合函子 + `thm.density` 稠密性定理 + `prop.representable-preserves-limits` 可表函子保所有极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.filtered-exact` 滤过余极限正合 → `prop.ind-representable-iff-left-exact` ind-可表示即左正合

**(2) 推出 (1)。** 由 `thm.density`，$T\cong\varinjlim_{(X,x)\in\mathcal C/T}h_X$，指标范畴 $\mathcal C/T$ 是小的。按 (2) 它又是滤过的，故 $T$ 是可表示预层的小滤过余极限。
**(1) 推出 (3)。** 在 $\mathcal C^{\mathrm{op}}$ 中应用 `prop.representable-preserves-limits`，可知每个 $h_X=\operatorname{Hom}_{\mathcal C}(-,X)$ 把 $\mathcal C$ 中的有限余极限送到集合的极限。由 `thm.presheaf-limits-colimits`，预层余极限逐对象计算

> 续见 proofs/imp.ind-representable-iff-left-exact.2.md
