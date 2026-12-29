# 用分部求和估计部分和尾段，再用一致 Cauchy 准则
`imp.uniform-abel-dirichlet` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.uniform-cauchy-series` 函数项级数一致收敛的 Cauchy 准则 + `thm.triangle` 三角不等式 → `thm.uniform-abel-dirichlet` 一致收敛的 Abel 判别法

给定容许误差 $\eta>0$，取 $\varepsilon=\eta/(1+3K)$。由 `thm.uniform-cauchy-series`，存在 $N$ 使 $k>m\ge N$ 时对一切 $x$ 有 $|B_k|<\varepsilon$。取 $\beta=\varepsilon$，上式右端不超过 $3K\varepsilon$。

远段和的绝对值不超过 $3K\varepsilon<\eta$（包括 $K=0$），常数与 $n,m,x$ 无关。再由 `thm.uniform-cauchy-series`，$\sum u_nv_n$ 在 $X$ 上一致收敛。∎
