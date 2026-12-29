# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

若 $\mu(A) > 0$：在半有限情形取 $B\subseteq A$、$0<\mu(B)<\infty$；在 $\{g\ne0\}$ σ-有限的情形，$A=\bigcup_k(A\cap F_k)$（$\mu(F_k)<\infty$），某个 $A\cap F_k$ 的测度在 $(0,\infty)$ 内，取它为 $B$。令 $f = \mu(B)^{-1} \chi_B s$，则 $\|f\|_1 = 1$，$f$ 是支集测度有限的有界可测函数，可用 第一步，而 $\int fg = \mu(B)^{-1}\int_B|g| \ge M(g) + \varepsilon$ —— 与 $|\int fg|\le M(g)$ 矛盾。

> 续见 proofs/imp.bounded-gives-lq.9.md
