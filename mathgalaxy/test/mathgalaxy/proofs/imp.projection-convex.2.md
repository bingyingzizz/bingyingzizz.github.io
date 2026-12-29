# 平行四边形法则与变分不等式 $\implies$ 凸闭集投影
`imp.projection-convex` · 推出 · strong 边 · 根 `../`

`def.hilbert-space` Hilbert 空间 + `ax.choice` 选择公理 + `def.convex-set` 凸集 + `def.closed-set` 闭集与闭包 + `def.inner-product` 内积 + `def.norm` 范数 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.parallelogram-inner-product` 平行四边形法则 + `def.sup-inf` 确界 → `thm.projection-convex` 凸闭集的最近点

故 $(y_n)$ 是 Cauchy 列；$H$ 完备给出极限 $y$，$C$ 闭给出 $y\in C$，由三角不等式，$|\|x-y_n\|-\|x-y\||\le\|y_n-y\|$，故 $\|x-y\|=d$。若 $y,y'$ 都是最近点，同一恒等式给出 $\|y-y'\|^2\le 4d^2-4d^2=0$。

> 续见 proofs/imp.projection-convex.3.md
