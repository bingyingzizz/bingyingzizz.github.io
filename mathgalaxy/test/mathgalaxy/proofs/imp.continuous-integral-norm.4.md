# 把连续过渡压缩到一点
`imp.continuous-integral-norm` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.real-complete-metric` ℝ 是完备度量空间 + `thm.ck-complete` C(K,E) 完备 + `thm.evt` 最值定理 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.norm` 范数 + `def.complete` 完备 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 → `ex.continuous-integral-norm` 连续函数的积分范数

**构造 Cauchy 列。** 令 $a=1/2$。对 $n\ge 2$，取 $f_n$ 在 $[0,a-1/n]$ 上为零，在 $[a,1]$ 上为一，中间用线段连接。对 $m\ge n$，两函数仅可能在 $[a-1/n,a]$ 上不同，差的绝对值至多为一，所以 $\|f_m-f_n\|_1\le 1/n$。

> 续见 proofs/imp.continuous-integral-norm.5.md
