# 层化保持满单分解
`imp.sheafification-image` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.filtered-exact` 滤过余极限正合 + `prop.set-effective-quotient` 集合的有效商与正则满射 + `def.image` 像 / 余像 → `prop.sheafification-image` 层化与像交换

预层态射经逐项像分解为逐项满射和单射。层化是左伴随，保满态射；它也保单射，因为匹配族沿单射仍单射，按覆盖筛细化取滤过余极限保单射，做两次即得层化。更具体地，逐项满射是其核对的余等化子（逐对象取商），层化保持这一余等化子，所得第一箭头是正则满态射。故第二箭头给出像：若复合经过另一个子对象，则到该子对象的映射因单性等化上述箭头对，从而唯一经该余等化子分解。
