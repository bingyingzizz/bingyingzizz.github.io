# 对闭图像的第一坐标投影应用逆算子定理
`imp.fa-closed-graph` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.banach-space` Banach 空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.bounded-inverse` 逆算子定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.norm` 范数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `thm.closed-graph` 闭图像定理

由 `prop.product-continuity`，$(x_n,u(x_n))\to(x,y)$ 恰指 $x_n\to x$ 且 $u(x_n)\to y$。图像若闭，就有 $(x,y)\in G(u)$，即 $y=u(x)$。反之，乘积的和距离使其第一可数（`prop.metric-ball-basis`）；由 `prop.first-countable-closure`，闭包中任一点是图像中某点

> 续见 proofs/imp.fa-closed-graph.3.md
