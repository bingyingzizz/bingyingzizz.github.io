# 用分部求和估计部分和尾段，再用一致 Cauchy 准则
`imp.uniform-dirichlet-test` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.uniform-cauchy-series` 函数项级数一致收敛的 Cauchy 准则 + `def.uniform-convergence` 一致收敛 + `thm.triangle` 三角不等式 → `thm.uniform-dirichlet-test` 一致收敛的 Dirichlet 判别法

记 $S_n=\sum_{k=1}^{n}u_k$。固定 $n>m\ge1$ 与 $x\in X$（下面省写 $x$），对 $m\le k\le n$ 记 $B_k=\sum_{j=m+1}^{k}u_j$，$B_m=0$。在 `lem.abel-summation` 中取 $a_k=0$（$k\le m$）、$a_k=u_k$（$k>m$）、$b_k=v_k$，得

$$\sum_{k=m+1}^{n}u_kv_k=B_nv_n-\sum_{k=m+1}^{n-1}B_k(v_{k+1}-v_k).$$

设 $|B_k|\le\beta$（$m<k\le n$）。因 $(v_k)$ 单调，各差 $v_{k+1}-v_k$ 同号，故 $\sum_{k=m+1}^{n-1}|v_{k+1}-v_k|=|v_n-v_{m+1}|$。由 `thm.triangle` 得

> 续见 proofs/imp.uniform-dirichlet-test.2.md
