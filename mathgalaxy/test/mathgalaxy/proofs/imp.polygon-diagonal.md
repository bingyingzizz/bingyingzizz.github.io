# 取最低顶点，看三角形 $vab$ 内部的顶点，选离 $ab$ 最远者
`imp.polygon-diagonal` · 推出 · strong 边 · 根 `../`

`def.jordan-curve` Jordan 曲线 + `def.convex-set` 凸集 → `lem.polygon-diagonal` 简单多边形的对角线

**约定。** $P=v_0\cdots v_{n-1}$（$n\ge4$）是简单闭多边形，$K=P\cup\{\Phi=1\}$ 由射线交点的奇偶性定义，不用 Jordan 曲线定理，$\operatorname{int}K$ 为其内部。对角线指连接不相邻顶点、开线段落在 $\operatorname{int}K$ 内且与 $P$ 只交于端点的线段。

> 续见 proofs/imp.polygon-diagonal.2.md
