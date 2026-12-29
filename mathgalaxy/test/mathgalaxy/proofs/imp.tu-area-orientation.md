# 面积形式的整体选取 $\iff$ 可定向
`imp.tu-area-orientation` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `def.orientable-surface` R³ 中的可定向曲面 + `prop.surface-area-change` 曲面面积元的 Gram 公式与换卡律 → `prop.surface-orientation` 曲面定向的三种等价描述

先把覆盖图册局部缩小成连通参数卡。在每张卡上，归一化叉积给出单位法向，坐标面积形式对应这一定向。由 `prop.surface-area-change`，比较同一点的局部法向与单位面积形式时，两者都按过渡行列式的符号改变。
若给定连续单位法向，则它与每张卡的单位法向相差一个连续的 $\{\pm1\}$ 值函数，由 `prop.connected-image-closure`，其像连通，只能是单点。若为负，交换两个参数。调整后局部法向一致，故过渡行列式均为正。反之正过渡保证局部法向和单位面积形式都能拼合。因为 $C^2$ 嵌入曲面上每张卡的归一化叉积为 $C^1$，连续整体法向在连通卡上与它相差常符号，

> 续见 proofs/imp.tu-area-orientation.2.md
