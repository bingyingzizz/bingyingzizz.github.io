# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

则 $f$ 有界、支集测度有限，$\left|\int fg\right| = \mu(B)^{-1/p}\int_B|g| > \varepsilon\,\mu(B)^{1-1/p}=\varepsilon\,\mu(B)^{1/q} > \varepsilon C^{1/q}$。由第一步，这个积分的绝对值 $\le M(g)$，令 $C\to\infty$ 与 $M(g)<\infty$ 矛盾。于是 $\{g\ne0\}=\bigcup_{k}\{|g|>1/k\}$ 是 σ-有限的。

**(b) 估计。** 取测度有限的 $E_n\uparrow\{g\ne0\}$，由简单函数逼近定理取 $0\le\psi_n\uparrow|g|$。令

$$g_n := \psi_n\chi_{E_n}\overline s ,\qquad |g_n|=\psi_n\chi_{E_n}\uparrow|g| ,$$

> 续见 proofs/imp.bounded-gives-lq.6.md
