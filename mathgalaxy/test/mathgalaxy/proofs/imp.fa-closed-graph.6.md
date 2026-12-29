# 对闭图像的第一坐标投影应用逆算子定理
`imp.fa-closed-graph` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.banach-space` Banach 空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.bounded-inverse` 逆算子定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.norm` 范数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `thm.closed-graph` 闭图像定理

**两次投影。** 把两个坐标投影都限制在图像上，得到线性映射
$$\pi_1:G(u)\to E,\quad(x,u(x))\mapsto x,\qquad \pi_2:G(u)\to F,\quad(x,u(x))\mapsto u(x).$$
对 $j=1,2$ 都有 $\|\pi_j(x,u(x))\|\le\|x\|+\|u(x)\|$，故两个投影都有界。这里比较的是输出范数和图像

> 续见 proofs/imp.fa-closed-graph.7.md
