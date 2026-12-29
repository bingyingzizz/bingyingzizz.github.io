# 先判定整系数组合，再比较两解之差
`imp.linear-congruence` · 推出 · strong 边 · 根 `../`

`def.congruence` 同余 + `thm.bezout` Bézout 恒等式 + `prop.integer-divisibility-laws` 整除的基本性质 → `prop.linear-congruence` 一次同余方程的可解判据与解集

方程等价于存在整数 $y$ 使 $ax+ny=b$。由 Bézout 定理，所有左边恰好组成 $d\mathbb Z$。

设 $x_0$ 是一个解，则 $x$ 也是解当且仅当 $n/d\mid (a/d)(x-x_0)$。将 $ua+vn=d$ 除以 $d$ 再乘以 $x-x_0$，可知上述条件推出 $n/d\mid x-x_0$。反向由整除的乘法性质立即成立，且 $d=n$ 时公式给出全部整数。
