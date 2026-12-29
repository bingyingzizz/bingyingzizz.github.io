# 两点插值，对 $y$ 取 $\min$ 得上界、对 $x$ 取 $\max$ 得下界
`imp.fa-closedsubalg-sw` · 推出 · strong 边 · 根 `../`

`lem.closed-subalgebra-lattice` 闭子代数是格 + `def.subalgebra-separating` 子代数与分离点 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.compact` 紧 + `def.closed-set` 闭集与闭包 → `thm.stone-weierstrass` Stone–Weierstrass 定理

**固定 $x$，压上界。** 开集 $U_y=\{z:g_{xy}(z)<f(z)+\varepsilon\}\ni y$。$K$ 紧，取有限子覆盖，对应于 $y_1,\ldots,y_m$。令 $h_x=\min_{1\le j\le m}g_{xy_j}\in\bar A$。则 $h_x<f+\varepsilon$ 在**整个** $K$ 上，且 $h_x(x)=f(x)$（每个 $g_{xy_j}(x)=f(x)$）。

> 续见 proofs/imp.fa-closedsubalg-sw.5.md
