# 通常距离与自然数尾集的邻域判据
`imp.sequence-limit-metric-specialization` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.metric-convergence` 度量收敛 + `def.topological-convergence` 极限（滤子/网） + `def.extended-real` 扩充实数 [−∞,+∞] + `def.order-topology` 序拓扑 + `def.metric-space` 距离空间 → `prop.sequence-limit-metric-specialization` 实数列极限是度量收敛的特例

它是扩充实数上的度量：非负、对称和三角不等式继承自实数的绝对值距离，非退化性来自 $\varphi$ 的单射性。开射线和开区间在这保序双射下分别对应开射线和开区间，故此度量诱导的拓扑恰是扩充实数的序拓扑。特别地，$d_{\mathrm{ext}}(x_n,+\infty)<1-\varphi(M)$ 当且仅当 $x_n>M$，而 $d_{\mathrm{ext}}(x_n,-\infty)<1+\varphi(M)$ 当且仅当 $x_n<M$。当 $M\to+\infty$ 或 $M\to-\infty$ 时，分别有 $1-\varphi(M)\to0$ 或 $1+\varphi(M)\to0$，所以两个无穷极限也都是度量收敛的真正特例。
