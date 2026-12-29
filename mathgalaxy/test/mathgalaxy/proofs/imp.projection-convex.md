# 平行四边形法则与变分不等式 $\implies$ 凸闭集投影
`imp.projection-convex` · 推出 · strong 边 · 根 `../`

`def.hilbert-space` Hilbert 空间 + `ax.choice` 选择公理 + `def.convex-set` 凸集 + `def.closed-set` 闭集与闭包 + `def.inner-product` 内积 + `def.norm` 范数 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.parallelogram-inner-product` 平行四边形法则 + `def.sup-inf` 确界 → `thm.projection-convex` 凸闭集的最近点

记 $d=d(x,C)$。

**(1) 存在与唯一。** 对每个正整数 $n$，因 $d$ 是所有范数 $\|x-z\|$（$z\in C$）的下确界，而 $\sqrt{d^2+1/n}>d$，故存在到 $x$ 的距离小于该数的点。由选择公理逐项选取 $y_n\in C$ 使 $\|x-y_n\|^2\le d^2+1/n$。$\tfrac{y_n+y_m}2\in C$，由 `thm.parallelogram-inner-product` 的正向结论，即平行四边形法则

$$\|y_n - y_m\|^2 = 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\Bigl\| x - \tfrac{y_n + y_m}{2} \Bigr\|^2 \le \frac2n+\frac2m .$$

> 续见 proofs/imp.projection-convex.2.md
