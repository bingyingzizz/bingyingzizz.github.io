# 取最低顶点，看三角形 $vab$ 内部的顶点，选离 $ab$ 最远者
`imp.polygon-diagonal` · 推出 · strong 边 · 根 `../`

`def.jordan-curve` Jordan 曲线 + `def.convex-set` 凸集 → `lem.polygon-diagonal` 简单多边形的对角线

**情形 2：闭三角形 $vab$ 中除 $v,a,b$ 外有顶点。** 在这些顶点中取到直线 $ab$ 距离最大者 $w$。设 $T_w$ 为以 $v$ 为顶点、以过 $w$ 且平行于 $ab$ 的线段为底的三角形（顶点 $v$，底边端点在 $va,vb$ 上）。

$T_w$ 的开内部不含 $P$ 的点：$T_w$ 内部不含顶点（除 $v$ 外，比 $w$ 离 $ab$ 更远的顶点不在 $\triangle vab$ 内）；一条边进入 $T_w$ 内部，只能穿过底边（侧边是 $va,vb$ 的一部分，不能穿过），而直线段穿入后无法再从底边穿出，必须在内部有端点，矛盾；若边沿底边所在直线，则不进入内部。所以 $T_w$ 的开内部是与 $P$ 不交的凸集，由 (F1)、(F2) 属于 $\operatorname{int}K$。

> 续见 proofs/imp.polygon-diagonal.7.md
