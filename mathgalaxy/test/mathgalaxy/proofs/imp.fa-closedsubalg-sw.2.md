# 两点插值，对 $y$ 取 $\min$ 得上界、对 $x$ 取 $\max$ 得下界
`imp.fa-closedsubalg-sw` · 推出 · strong 边 · 根 `../`

`lem.closed-subalgebra-lattice` 闭子代数是格 + `def.subalgebra-separating` 子代数与分离点 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.compact` 紧 + `def.closed-set` 闭集与闭包 → `thm.stone-weierstrass` Stone–Weierstrass 定理

$\|u_n\|_\infty\le\|u\|_\infty+\|u_n-u\|_\infty$ 有界，右端趋零，故闭包仍为子代数。由 `lem.closed-subalgebra-lattice`，它是格。

> 续见 proofs/imp.fa-closedsubalg-sw.3.md
