# 两点插值，对 $y$ 取 $\min$ 得上界、对 $x$ 取 $\max$ 得下界
`imp.fa-closedsubalg-sw` · 推出 · strong 边 · 根 `../`

`lem.closed-subalgebra-lattice` 闭子代数是格 + `def.subalgebra-separating` 子代数与分离点 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.compact` 紧 + `def.closed-set` 闭集与闭包 → `thm.stone-weierstrass` Stone–Weierstrass 定理

**变动 $x$，抬下界。** 开集 $V_x=\{z:h_x(z)>f(z)-\varepsilon\}\ni x$，取有限覆盖 $V_{x_1},\ldots,V_{x_n}$，令 $h=\max_{1\le i\le n}h_{x_i}\in\bar A$。则在 $K$ 上 $h>f-\varepsilon$，并且每个 $h_{x_i}<f+\varepsilon$ 故 $h<f+\varepsilon$。所以 $\|f-h\|_\infty\le\varepsilon$。误差任意且 $\bar A$ 闭，故 $f\in\bar A$。$\blacksquare$

> 第一次取有限子覆盖后，逐点取最小值得到一个在指定点取到目标值、在全空间满足上界的函数。第二次取有限子覆盖后，逐点取最大值使下界也在全空间成立。
