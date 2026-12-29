# 通常距离与自然数尾集的邻域判据
`imp.sequence-limit-metric-specialization` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.metric-convergence` 度量收敛 + `def.topological-convergence` 极限（滤子/网） + `def.extended-real` 扩充实数 [−∞,+∞] + `def.order-topology` 序拓扑 + `def.metric-space` 距离空间 → `prop.sequence-limit-metric-specialization` 实数列极限是度量收敛的特例

赋予 $\overline{\mathbb R}$ 序拓扑。$+\infty$ 的邻域基是 $\{t:t>M\}$，$-\infty$ 的邻域基是 $\{t:t<M\}$（$M\in\mathbb R$）。按 `def.topological-convergence` 的收敛定义，分别得到最终大于每个实数和最终小于每个实数；这两种情形都不是实数中有限的极限。

事实上，令 $\varphi(t)=t/(1+|t|)$（$t\in\mathbb R$），并规定 $\varphi(+\infty)=1$、$\varphi(-\infty)=-1$。则 $\varphi$ 严格递增，且对 $-1<u<1$ 其逆为 $u/(1-|u|)$；连同端点给出 $\overline{\mathbb R}$ 到 $[-1,1]$ 的保序双射。定义
$$d_{\mathrm{ext}}(s,t)=|\varphi(s)-\varphi(t)|$$

> 续见 proofs/imp.sequence-limit-metric-specialization.3.md
