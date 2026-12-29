# 无穷乘积收敛的必要条件
`imp.mg4h1-product-necessary` · 推出 · strong 边 · 根 `../`

`prop.limit-arithmetic` 极限的四则运算与保序性 → `thm.product-necessary` 无穷乘积收敛的必要条件

记 $P_n=\prod_{j=1}^n u_j$，$P_0=1$，且 $P_n\to L\ne0$。若某因子为零，则其后的部分积恒为零，矛盾。因此 $u_n=P_n/P_{n-1}\to1$。固定 $k$，尾乘积的部分积为 $P_m/P_{k-1}$，故尾乘积存在且等于 $L/P_{k-1}$；当 $k\to\infty$ 时趋于1。
