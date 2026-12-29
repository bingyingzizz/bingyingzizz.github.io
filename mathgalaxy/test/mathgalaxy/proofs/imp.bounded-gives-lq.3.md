# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

$$\left| \int fg \right| = \lim_n \left| \int \varphi_n g \right| \le \limsup_n M(g)\|\varphi_n\|_p \le M(g)\,\|f\|_p .$$

**第二步。$q < \infty$（此时 $p>1$）。** 若 $g=0$ 几乎处处，则结论平凡；以下设其非零集有正测度。

> 续见 proofs/imp.bounded-gives-lq.4.md
