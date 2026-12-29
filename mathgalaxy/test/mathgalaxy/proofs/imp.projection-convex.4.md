# 平行四边形法则与变分不等式 $\implies$ 凸闭集投影
`imp.projection-convex` · 推出 · strong 边 · 根 `../`

`def.hilbert-space` Hilbert 空间 + `ax.choice` 选择公理 + `def.convex-set` 凸集 + `def.closed-set` 闭集与闭包 + `def.inner-product` 内积 + `def.norm` 范数 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.parallelogram-inner-product` 平行四边形法则 + `def.sup-inf` 确界 → `thm.projection-convex` 凸闭集的最近点

**(3) 非扩张。** 记 $y=P_C(x)$、$y'=P_C(x')$。在 (2) 中分别取 $z=y'$ 与 $z=y$ 并相加，
$$\operatorname{Re}\langle (x-y)-(x'-y'),\,y'-y\rangle\le0,$$
即 $\|y-y'\|^2\le\operatorname{Re}\langle x-x',y-y'\rangle\le\|x-x'\|\,\|y-y'\|$（Cauchy–Schwarz），故 $\|y-y'\|\le\|x-x'\|$。

**(4)** $x\in C$ 时 $d=0$，$P_C(x)=x$；而 $P_C$ 的值在 $C$ 中。$\blacksquare$
