# 卡里化归为自治 ODE $\implies$ 局部流存在唯一且光滑
`imp.mf2-flow-local` · 推出 · strong 边 · 根 `../`

`def.vector-field` 向量场 + `def.manifold-chart` 图卡 + `thm.smooth-autonomous-ode` 光滑自治方程的初值问题 + `def.integral-curve` 积分曲线 → `thm.flow-local` 局部流

**局部群性质。** 设 $|s|,|t|,|s+t|<\varepsilon$，且 $\varphi_t(q)\in U$。曲线 $u\mapsto\varphi_{u}(\varphi_t(q))$ 与 $u\mapsto\varphi_{u+t}(q)$ 都是积分曲线，在 $u=0$ 时相同，并且都在 $0$ 与 $s$ 之间的闭区间上有定义。由唯一性，取 $u=s$ 即得 $\varphi_s(\varphi_t(q))=\varphi_{s+t}(q)$。

> 在图卡中使用 `thm.smooth-autonomous-ode`，其公共时间区间与联合光滑性保证局部流随初值光滑变化。
