# 集合滤过余极限与有限极限交换，再施层化
`imp.sheaf-filtered-colimits-exact` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `prop.filtered-exact` 滤过余极限正合 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合

**2. 滤过余极限正合。** 设 $I$ 滤过、$K$ 是有限图。由集合中的滤过余极限与有限极限交换（`prop.filtered-exact`，逐点使用），
$$\varinjlim_{I} \varprojlim_{K} D = a\bigl(\varinjlim^{\mathrm{P}}_{I} \varprojlim_{K} D\bigr) = a\bigl(\varprojlim_{K} \varinjlim^{\mathrm{P}}_{I} D\bigr) = \varprojlim_{K} \varinjlim_{I} D.$$

$\blacksquare$
