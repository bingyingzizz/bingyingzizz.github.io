# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

则 $g_n$ 有界、支集测度有限，$\|g_n\|_q<\infty$（不妨去掉使 $\|g_n\|_q=0$ 的 $n$）。令

$$f_n := \frac{|g_n|^{q-1}s}{\|g_n\|_q^{\,q-1}}$$

（$q=1$ 时 $|g_n|^{0}$ 理解为 $\chi_{\{g_n\ne0\}}$），则 $f_n$ 有界、支集测度有限，$\|f_n\|_p=1$（$q>1$ 时用 $(q-1)p=q$ 计算积分，$q=1$ 时它在正测度集上模为一且其余处为零）。由 $|g|\ge|g_n|$，

$$\int f_n g=\int |f_n||g| \ge \int \frac{|g_n|^{q-1}|g_n|}{\|g_n\|_q^{\,q-1}}=\|g_n\|_q ,$$

> 续见 proofs/imp.bounded-gives-lq.7.md
