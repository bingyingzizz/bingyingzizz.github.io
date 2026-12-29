# 卡里化归为自治 ODE $\implies$ 局部流存在唯一且光滑
`imp.mf2-flow-local` · 推出 · strong 边 · 根 `../`

`def.vector-field` 向量场 + `def.manifold-chart` 图卡 + `thm.smooth-autonomous-ode` 光滑自治方程的初值问题 + `def.integral-curve` 积分曲线 → `thm.flow-local` 局部流

**局部流。** 取 $p$ 处图卡，积分曲线方程变为开集上的 $\dot x=X(x)$。由 `thm.smooth-autonomous-ode`，缩小初值邻域可取公共时间区间 $(-\varepsilon,\varepsilon)$，再用逆图卡送回即得局部流。

**唯一性。** 若两条积分曲线在同一时刻相同，则在公共区间上，它们相等的时刻集合由局部唯一性为开，由 Hausdorff 性为闭，且非空。区间连通，故两条曲线在公共区间上一致。

> 续见 proofs/imp.mf2-flow-local.2.md
