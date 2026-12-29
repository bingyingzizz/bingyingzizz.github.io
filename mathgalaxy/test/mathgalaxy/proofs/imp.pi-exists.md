# 交错级数估值与余弦的严格单调性
`imp.pi-exists` · 推出 · strong 边 · 根 `../`

`def.trig-function` 正弦与余弦 + `prop.trig-series-radius` 正弦与余弦的收敛半径 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `thm.ivt` 介值定理 + `thm.mvt` Lagrange 中值定理 → `prop.pi-exists` 余弦的首个正零点

由 `prop.trig-series-radius`，两个级数都绝对收敛，可以对相邻项分组。当 $0<x\le2$，正弦级数从第三项起两两配对，每对之和非负，因为绝对值之比 $x^2/((2k+2)(2k+3))<1$。于是 $\sin x\ge x-x^3/6>0$。同理余弦在 $2$ 处从第四项起配对的和非正，故 $\cos 2\le1-2+16/24<0$。又 $\cos 0=1$，余弦可导因而连续，由`thm.ivt`有零点。因 $\cos'=-\sin$ 在 $(0,2)$ 为负，`thm.mvt`给出严格递减，故这个零点唯一，也是最小正零点。
