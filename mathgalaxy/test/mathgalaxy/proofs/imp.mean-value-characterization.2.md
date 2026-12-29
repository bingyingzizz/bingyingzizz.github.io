# 与圆盘上 Dirichlet 问题的解比较
`imp.mean-value-characterization` · 推出 · strong 边 · 根 `../`

`thm.dirichlet-disk` 圆盘上的 Dirichlet 问题 + `thm.harmonic-mean-value` 调和函数的均值性质 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-clopen` 连通性的闭开集判据 → `thm.mean-value-characterization` 均值公式刻画调和函数

非空。由 $w$ 连续，$E$ 在 $B(a,r)$ 中闭。再取 $c\in E$ 与 $s>0$，使 $\overline{B(c,s)}\subset B(a,r)$。对每个 $0<\rho\le s$，圆周均值公式给出

$$\frac{1}{2\pi}\int_0^{2\pi}\bigl(m-w(c+\rho e^{i\theta})\bigr)\,\mathrm{d}\theta=m-w(c)=0.$$

被积函数连续且非负。若它在某点为正，就在一段区间上有正的下界，积分便为正。故它恒为零，即圆周 $|z-c|=\rho$ 含于 $E$。让 $\rho$ 取遍 $(0,s]$，得 $B(c,s)\subset E$，所以 $E$ 是开集。

开圆盘连通，$E$ 非空且既开又闭，故 $E=B(a,r)$。由连续性，$w$ 在圆周上也等于 $m>0$，与圆周上 $w=0$ 矛盾。因此 $w\le0$。

> 续见 proofs/imp.mean-value-characterization.3.md
