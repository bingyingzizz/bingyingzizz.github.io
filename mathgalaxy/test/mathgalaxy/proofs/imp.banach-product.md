# 分解乘积的增量并用次乘性估计
`imp.banach-product` · 推出 · strong 边 · 根 `../`

`def.banach-algebra` Banach 代数 → `prop.banach-product-continuous` Banach 代数的乘法连续

积空间中两点的距离是两个坐标距离的最大值。若 $\|h\|,\|k\|<\delta\le1$，则由分配律、三角不等式和次乘性，$\|(x+h)(y+k)-xy\|\le\|x\|\|k\|+\|h\|\|y\|+\|h\|\|k\|\le\delta(\|x\|+\|y\|+1)$。给定 $\varepsilon>0$，取 $\delta=\min(1,\varepsilon/(2+2\|x\|+2\|y\|))$ 即可。
