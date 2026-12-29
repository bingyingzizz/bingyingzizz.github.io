# 让一列开集逐点覆盖，却始终漏掉指定邻域的一部分
`imp.top-no-exponential` · 推出 · strong 边 · 根 `../`

`ex.sierpinski-space` Sierpiński 空间 + `def.cartesian-closed-category` 笛卡尔闭范畴 + `def.product-topology` 积拓扑 → `ex.top-no-exponential` 有理数空间上的指数对象反例

**求值连续会要求什么？** 由 `ex.sierpinski-space`，空间 $X$ 到 $S$ 的连续映射正是开集的特征函数。假设指数对象 $E$ 存在。对单点空间用 `def.cartesian-closed-category` 的自然双射，可以把 $E$ 的点认作 $\mathbb Q$ 的开集。此时求值映射 $\operatorname{ev}(U,q)$ 在 $q\in U$ 时为 $1$，否则为 $0$。

因为 $\{1\}$ 开，求值在 $(\mathbb Q,0)$ 连续，由 `def.product-topology` 存在 $E$ 中点 $\mathbb Q$ 的开邻域 $\mathcal W$ 和有理数 $0$ 的开邻域 $V$，使每个 $U\in\mathcal W$ 都包含 $V$。

> 续见 proofs/imp.top-no-exponential.2.md
