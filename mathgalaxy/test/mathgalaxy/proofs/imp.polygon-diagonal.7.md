# 取最低顶点，看三角形 $vab$ 内部的顶点，选离 $ab$ 最远者
`imp.polygon-diagonal` · 推出 · strong 边 · 根 `../`

`def.jordan-curve` Jordan 曲线 + `def.convex-set` 凸集 → `lem.polygon-diagonal` 简单多边形的对角线

开线段 $(v,w)$ 位于 $T_w$ 的开内部（$w$ 在底边上，不是底边端点：底边端点在 $va,vb$ 上，那里没有顶点，因为边 $va,vb$ 的内部不含顶点），故 $(v,w)\subseteq\operatorname{int}K$，与 $P$ 只交于端点。$w\ne a,b$ 且 $v$ 的邻居只有 $a,b$，所以 $v,w$ 不相邻，$vw$ 是对角线。$\blacksquare$
