# 逐点构造极限算子，再传递统一估计
`imp.bounded-operators-banach-proof` · 推出 · strong 边 · 根 `../`

`def.bounded-operator` 有界线性算子 + `prop.operator-norm` 算子范数与最小有界常数 + `def.banach-space` Banach 空间 + `def.norm` 范数 + `def.complete` 完备 → `thm.bounded-operators-banach` B(E,F) 完备

收敛：给定 $\varepsilon>0$，取 $N$ 使 $k,l\ge N$ 时 $\lVert u_k-u_l\rVert<\varepsilon$。对任意 $x$ 与 $k\ge N$，
$$\lVert u_kx-ux\rVert=\lim_l\lVert u_kx-u_lx\rVert\le\varepsilon\lVert x\rVert ,$$
故 $\lVert u_k-u\rVert\le\varepsilon$（$k\ge N$）。于是 $u_k\to u$。∎
