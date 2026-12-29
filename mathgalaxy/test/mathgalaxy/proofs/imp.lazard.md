# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

**从余极限到平坦性。** 对任一左模 $M$，由`prop.balanced-tensor-universal`，
$$(\varinjlim_i F_i)\otimes_R M\cong\varinjlim_i(F_i\otimes_R M).$$
事实上从左端到阿贝尔群的同态对应各 $F_i\times M$ 上相容的平衡映射族。滤过余极限在模和阿贝尔群上按底集合计算，因为有限多个元素及关系可在共同阶段实现。它保持核（集合的滤过余极限保有限极限）及余核（余极限保余极限），故正合。由`prop.free-flat`，各 $F_i$ 自由因而平坦，遂得左端关于 $M$ 正合。

> 续见 proofs/imp.lazard.2.md
