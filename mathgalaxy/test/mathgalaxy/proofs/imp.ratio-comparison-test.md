# 利用两通项之比的单调性作比较
`imp.ratio-comparison-test` · 推出 · strong 边 · 根 `../`

`thm.series-linearity` 收敛级数的线性组合 + `thm.comparison-test` 比较判别法 → `prop.ratio-comparison-test` 比值比较判别法

对 $n\ge N$，假设可改写为 $\frac{u_{n+1}}{v_{n+1}}\le\frac{u_n}{v_n}$。故对一切 $n\ge N$ 有

$$u_n\le C\,v_n,\qquad C=\frac{u_N}{v_N}>0.$$

若 $\sum v_n$ 收敛，则 $\sum Cv_n$ 的部分和是 $\sum v_n$ 的部分和的 $C$ 倍，故也收敛。有限个初始项不影响收敛性，由 `thm.comparison-test` 得 $\sum u_n$ 收敛。第二个结论是第一个的逆否命题。∎
