# 对两个解的差使用最大值原理
`imp.dirichlet-uniqueness` · 推出 · strong 边 · 根 `../`

`thm.harmonic-maximum` 调和函数的最大值原理 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-clopen` 连通性的闭开集判据 → `prop.dirichlet-uniqueness` Dirichlet 问题的唯一性

设 $h_1,h_2$ 都是解，令 $w=h_1-h_2$。它在 $\overline\Omega$ 上连续，在 $\Omega$ 内调和，在 $\partial\Omega$ 上为零。$\overline\Omega$ 有界且闭，因而是紧集，由最值定理 $w$ 取到最大值 $m$。

假设 $m>0$。最大值只能在 $\Omega$ 内取到，由调和函数的最大值原理，$w$ 在 $\Omega$ 内恒等于 $m$。由连续性，$w$ 在 $\overline\Omega$ 上也恒等于 $m$。平面连通，非空有界的开集 $\Omega$ 不等于整个平面，故不能既开又闭。因此 $\Omega$ 不是闭集，$\partial\Omega$ 非空。在边界点处得到 $m=0$，矛盾。故 $w\le0$。

对 $-w=h_2-h_1$ 作同样论证，得 $w\ge0$。所以 $h_1=h_2$。
