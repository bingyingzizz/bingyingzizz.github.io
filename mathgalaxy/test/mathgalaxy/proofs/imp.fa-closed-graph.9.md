# 对闭图像的第一坐标投影应用逆算子定理
`imp.fa-closed-graph` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.banach-space` Banach 空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.bounded-inverse` 逆算子定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.norm` 范数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `thm.closed-graph` 闭图像定理

而 $\|u(x)-u(y)\|\le\|u\|\,\|x-y\|$，故 $u$ 连续。

> 只有第一投影需要求逆。第二投影只负责读出函数值，无须单射或满射。把第二投影定义在整个乘积空间上也得到相同的复合，因为第一投影的逆总取值于图像中。
