# 集合逐纤维的余极限与左正合层化
`imp.sheaf-colimits-universal` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `def.universal-colimit` 万有余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `prop.sheaf-colimits-universal` 层范畴的余极限万有

**1. 余极限万有。** 在集合范畴中，沿 $f : Y' \to Y$ 的拉回保余极限：$\mathbf{Set}/Y$ 等价于 $Y$ 上的集合族，余极限逐纤维计算，拉回只是改换指标。于是对层的图 $D \to Y$ 与 $Y' \to Y$，有预层同构 $(\varinjlim^{\mathrm{P}} D) \times_{Y} Y' \cong \varinjlim^{\mathrm{P}}(D \times_{Y} Y')$。两边作用 $a$，左边由正合性是 $(\varinjlim D) \times_{Y} Y'$，右边是 $\varinjlim(D \times_{Y} Y')$。$\blacksquare$
