# 用分部求和估计部分和尾段，再用一致 Cauchy 准则
`imp.uniform-dirichlet-test` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.uniform-cauchy-series` 函数项级数一致收敛的 Cauchy 准则 + `def.uniform-convergence` 一致收敛 + `thm.triangle` 三角不等式 → `thm.uniform-dirichlet-test` 一致收敛的 Dirichlet 判别法

$$\Bigl|\sum_{k=m+1}^{n}u_kv_k\Bigr|\le\beta\,\bigl(|v_n|+|v_n-v_{m+1}|\bigr)\le\beta\,\bigl(2|v_n|+|v_{m+1}|\bigr).$$

$B_k=S_k-S_m$，故 $|B_k|\le2M$。给定容许误差 $\eta>0$，取 $\varepsilon=\eta/(1+6M)$，由 $v_n\to0$ 一致，存在 $N$ 使 $k\ge N$ 时对一切 $x$ 有 $|v_k(x)|<\varepsilon$。当 $n>m\ge N$ 时右端不超过 $6M\varepsilon$。

远段和的绝对值不超过 $6M\varepsilon<\eta$（包括 $M=0$），常数与 $n,m,x$ 无关。再由 `thm.uniform-cauchy-series`，$\sum u_nv_n$ 在 $X$ 上一致收敛。∎
