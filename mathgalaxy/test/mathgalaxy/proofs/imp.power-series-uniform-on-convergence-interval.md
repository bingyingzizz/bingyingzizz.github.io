# 端点处用 Abel 型估计
`imp.power-series-uniform-on-convergence-interval` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.uniform-abel-dirichlet` 一致收敛的 Abel 判别法 + `def.power-series` 幂级数 + `def.uniform-convergence` 一致收敛 → `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛

对 `def.power-series` 中以 $x_0$ 为中心的级数，记其收敛半径为 $R$。若 $R=0$，则 $I=\{x_0\}$，$[a,b]$ 只能是单点，级数在该点收敛即得结论。以下 $R>0$。

由收敛半径定理，$I$ 含所有 $|x-x_0|<R$ 的点且不含 $|x-x_0|>R$ 的点，故 $I$ 是含中心 $x_0$ 的区间（可退化为一点）。

设 $b>x_0$ 且 $b\in I$。令 $u_n=a_n(b-x_0)^n$、$v_n(x)=\left((x-x_0)/(b-x_0)\right)^n$（$v_0=1$）。常函数项级数 $\sum u_n$ 收敛，故在 $[x_0,b]$ 上一致收敛；$v_n$ 在 $[x_0,b]$ 上以 $1$ 为界，且对每个 $x$ 随 $n$ 单调不增。由 Abel 判别法，$\sum u_nv_n(x)=\sum a_n(x-x_0)^n$ 在 $[x_0,b]$ 上一致收敛。

> 续见 proofs/imp.power-series-uniform-on-convergence-interval.2.md
