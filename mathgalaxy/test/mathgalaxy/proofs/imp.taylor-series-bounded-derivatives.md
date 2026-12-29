# 估计 Lagrange 余项
`imp.taylor-series-bounded-derivatives` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `def.taylor-series-remainder` Taylor 级数与余项 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.ratio-test` 比值判别法（d'Alembert） + `thm.series-term-zero` 级数收敛的必要条件 → `thm.taylor-series-bounded-derivatives` 导数一致有界时的 Taylor 展开

$x=x_0$ 时误差恒为零。固定 $x\in I$，$x\ne x_0$。Lagrange 余项形式给出 $\xi$ 介于两点之间，使 $n$ 阶 Taylor 多项式的误差为 $f^{(n+1)}(\xi)(x-x_0)^{n+1}/(n+1)!$。因此对所有 $x\in I$，误差的绝对值都不超过 $b_n=M\delta^{n+1}/(n+1)!$。

> 续见 proofs/imp.taylor-series-bounded-derivatives.2.md
