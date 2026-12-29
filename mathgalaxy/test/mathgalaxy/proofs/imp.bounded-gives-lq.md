# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

在 $g\ne0$ 处令 $s=\overline g/|g|$，在 $g=0$ 处令 $s=0$。这样 $s$ 可测，$|s|\le1$，且 $sg=|g|$。

**第一步。** 在某个有限测度集外为零的有界可测函数 $f$ 也满足 $|\int fg| \le M(g)\,\|f\|_p$。

> 续见 proofs/imp.bounded-gives-lq.2.md
