# 两点插值，对 $y$ 取 $\min$ 得上界、对 $x$ 取 $\max$ 得下界
`imp.fa-closedsubalg-sw` · 推出 · strong 边 · 根 `../`

`lem.closed-subalgebra-lattice` 闭子代数是格 + `def.subalgebra-separating` 子代数与分离点 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.compact` 紧 + `def.closed-set` 闭集与闭包 → `thm.stone-weierstrass` Stone–Weierstrass 定理

空空间情形显然，以下假设空间非空。记 $\bar A$ 为 $A$ 在 $C(K,\mathbb{R})$ 中的一致闭包。它包含 $A$，因而含单位且分离点。闭包中每个函数都可用 $A$ 中的函数以小于 $1/n$ 的一致误差逐次逼近。线性运算保持一致极限。若 $u_n,v_n\in A$ 分别一致趋于 $u,v$，则 $\|u_nv_n-uv\|_\infty\le\|u_n\|_\infty\|v_n-v\|_\infty+\|v\|_\infty\|u_n-u\|_\infty$。因 

> 续见 proofs/imp.fa-closedsubalg-sw.2.md
