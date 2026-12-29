# 有限三角部分和与尾项估计推出 Cauchy 乘积公式
`imp.series-product` · 推出 · strong 边 · 根 `../`

`thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `thm.monotone-convergence` 单调有界定理 + `prop.complex-triangle` 模长的三角不等式 → `thm.series-product` Cauchy 乘积

令 $T_N=\sum_{k=0}^N c_k=\sum_{m+n\le N}a_mb_n$，这里 $m,n\ge0$，等式只重组有限项。取 $M=\lfloor N/2\rfloor$。方形 $0\le m,n\le M$ 包含于三角形 $m+n\le N$，其和为 $A_MB_M$。差集中每项满足 $m>M$ 或 $n>M$，故由有限三角不等式、模的乘法性与有限和分配律，

$$|T_N-A_MB_M|\le V\sum_{m>M}|a_m|+U\sum_{n>M}|b_n|\longrightarrow0.$$

因为 $A_MB_M\to AB$，所以 $T_N\to AB$。另有

$$\sum_{k=0}^N|c_k|\le \sum_{m+n\le N}|a_m b_n|\le \left(\sum_{m=0}^N|a_m|\right)\left(\sum_{n=0}^N|b_n|\right)\le UV.$$

> 续见 proofs/imp.series-product.3.md
