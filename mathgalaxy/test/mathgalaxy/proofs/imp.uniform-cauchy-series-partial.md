# 对部分和直接用函数列判据
`imp.uniform-cauchy-series-partial` · 推出 · strong 边 · 根 `../`

`prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 → `thm.uniform-cauchy-series` 函数项级数一致收敛的 Cauchy 准则

令 $S_n=\sum_{j=1}^n u_j$。由 `prop.uniform-cauchy-criterion`，部分和一致收敛当且仅当它们构成一致 Cauchy 列。交换两个下标只改变差的符号，相等时差为零，因此只需检验 $n>m$。代入 $S_n-S_m=\sum_{j=m+1}^n u_j$ 即得结论。
