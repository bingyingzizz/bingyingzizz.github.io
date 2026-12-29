# 用上确界和连续性排除两种严格不等式
`imp.ivt` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `def.metric-continuity` 度量空间的连续 → `thm.ivt` 介值定理

于是 $f(\xi)\le c$，由 $f(b)>c$ 得 $\xi<b$。若 $f(\xi)<c$，同样用 $\varepsilon=(c-f(\xi))/2$ 取 $\delta>0$，则 $x=\min\{\xi+\delta/2,b\}$ 满足 $f(x)<c$ 且 $x>\xi$，与 $\xi$ 是上界矛盾。故 $f(\xi)=c$。

> 整个论证只对区间内的点使用连续性，因而也适用于端点的单侧邻域。
