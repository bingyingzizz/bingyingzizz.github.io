# 对闭图像的第一坐标投影应用逆算子定理
`imp.fa-closed-graph` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.banach-space` Banach 空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.bounded-inverse` 逆算子定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.norm` 范数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `thm.closed-graph` 闭图像定理

对每个 $x\in E$，图像中恰有一个点 $(x,u(x))$ 投影到它，所以 $\pi_1$ 是双射。由逆算子定理，$\pi_1^{-1}:E\to G(u)$ 有界。再由 $\pi_2$ 读出第二坐标，得到 $u=\pi_2\circ\pi_1^{-1}$。由算子乘法的范数不等式，$\|u\| \le \|\pi_2\|\,\|\pi_1^{-1}\|$。因

> 续见 proofs/imp.fa-closed-graph.9.md
