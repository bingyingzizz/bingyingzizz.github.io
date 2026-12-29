# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

再由 第一步，$\|g_n\|_q\le \int f_ng\le M(g)$。**单调收敛**：$\|g_n\|_q\uparrow\|g\|_q$，故 $\|g\|_q\le M(g)<\infty$，$g\in L^q$；反向不等式 $M(g)\le\|g\|_q$ 在 $q>1$ 时由 Hölder 得到，$q=1$ 时直接对 $|fg|\le\|f\|_\infty |g|$ 几乎处处积分。

**第三步。$q = \infty$（$p=1$）。** 对 $\varepsilon > 0$ 令 $A = \{|g(x)| \ge M(g) + \varepsilon\}$。

> 续见 proofs/imp.bounded-gives-lq.8.md
