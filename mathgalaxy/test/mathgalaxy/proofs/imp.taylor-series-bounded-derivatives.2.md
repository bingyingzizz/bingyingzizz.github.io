# 估计 Lagrange 余项
`imp.taylor-series-bounded-derivatives` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `def.taylor-series-remainder` Taylor 级数与余项 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.ratio-test` 比值判别法（d'Alembert） + `thm.series-term-zero` 级数收敛的必要条件 → `thm.taylor-series-bounded-derivatives` 导数一致有界时的 Taylor 展开

若 $M=0$，误差恒为零。若 $M>0$，由阿基米德性质，$b_{n+1}/b_n=\delta/(n+2)\to0$。由比值判别法，$\sum_{n\ge 0}b_n$ 收敛，故其通项趋于零。由于上界与 $x$ 无关，收敛在整个 $I$ 上一致。 ∎

> **结论。**

设 $\delta>0$，实值函数 $f$ 在 $I=(x_0-\delta,x_0+\delta)$ 上无穷次可导，且存在常数 $M\ge0$ 使 $|f^{(n)}(x)|\le M$ 对一切整数 $n\ge0$ 与 $x\in I$ 成立。则 $f$ 在 $x_0$ 处的 Taylor 级数在 $I$ 上一致收敛到 $f$。
