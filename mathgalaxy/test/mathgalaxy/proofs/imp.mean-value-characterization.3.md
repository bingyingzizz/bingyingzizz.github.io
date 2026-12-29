# 与圆盘上 Dirichlet 问题的解比较
`imp.mean-value-characterization` · 推出 · strong 边 · 根 `../`

`thm.dirichlet-disk` 圆盘上的 Dirichlet 问题 + `thm.harmonic-mean-value` 调和函数的均值性质 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-clopen` 连通性的闭开集判据 → `thm.mean-value-characterization` 均值公式刻画调和函数

**第三步：得出调和性。** $-w$ 同样连续、满足圆周均值公式且在圆周上为零，由第二步 $-w\le0$。于是 $w=0$，即 $u=v$，$u$ 在 $B(a,r)$ 内属于 $C^2$ 且 $\Delta u=0$。这样的开圆盘覆盖 $\Omega$，而这两个条件都可在每点附近检验，故 $u$ 在 $\Omega$ 上调和。
