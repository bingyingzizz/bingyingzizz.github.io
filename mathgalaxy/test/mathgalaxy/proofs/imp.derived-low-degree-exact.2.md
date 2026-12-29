# 长正合列的头几项就是低次正合列
`imp.derived-low-degree-exact` · 推出 · strong 边 · 根 `../`

`prop.group-cohom-compute` 用标准消解计算群上同调 + `thm.group-cohomology-long-exact` 群上同调长正合列 → `prop.low-degree-exact` 低次正合列

**再用长正合列。** 由 `thm.group-cohomology-long-exact`，给定左群环模的短正合列后，完整群上同调长正合列的开头即为第二条所列各项，其中 $c\in C^G$ 的连接像由任一提升 $b\in B$ 的一次上边界 $g\mapsto gb-b$ 表示。此上链取值于 $A$，换提升只改变一个取值于 $A$ 的上边界。

> 另一证法先识别标准复形低次项，再截取完整群上同调长正合列，不断言末箭头满射。
