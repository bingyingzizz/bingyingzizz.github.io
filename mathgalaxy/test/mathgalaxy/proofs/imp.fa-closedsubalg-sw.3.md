# 两点插值，对 $y$ 取 $\min$ 得上界、对 $x$ 取 $\max$ 得下界
`imp.fa-closedsubalg-sw` · 推出 · strong 边 · 根 `../`

`lem.closed-subalgebra-lattice` 闭子代数是格 + `def.subalgebra-separating` 子代数与分离点 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.compact` 紧 + `def.closed-set` 闭集与闭包 → `thm.stone-weierstrass` Stone–Weierstrass 定理

**两点插值。** $x\ne y$、$\alpha,\beta\in\mathbb{R}$：取 $g\in\bar A$ 使 $g(x)\ne g(y)$，解 $a+bg(x)=\alpha$、$a+bg(y)=\beta$（系数行列式 $g(y)-g(x)\ne0$），$a\cdot1+bg\in\bar A$ 在两点取指定值。$x=y$ 时只需 $\alpha=\beta$，取常数 $\alpha$。

固定 $f\in C(K,\mathbb{R})$、$\varepsilon>0$。对每对 $(x,y)$ 取 $g_{xy}\in\bar A$ 使 $g_{xy}(x)=f(x)$、$g_{xy}(y)=f(y)$。

> 续见 proofs/imp.fa-closedsubalg-sw.4.md
