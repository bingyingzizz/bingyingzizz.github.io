# 把连续过渡压缩到一点
`imp.continuous-integral-norm` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.real-complete-metric` ℝ 是完备度量空间 + `thm.ck-complete` C(K,E) 完备 + `thm.evt` 最值定理 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.norm` 范数 + `def.complete` 完备 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 → `ex.continuous-integral-norm` 连续函数的积分范数

**积分范数。** 逐项核对范数的定义。由反三角不等式，连续函数的绝对值连续，由最值定理知它在闭区间上有界。闭区间上的连续函数都可积。由绝对值的乘法性和积分的线性，$\|cf\|_1=|c|\,\|f\|_1$。逐点三角不等式和积分保序给出 $\|f+g\|_1\le\|f\|_1+\|g\|_1$。零函数的积分范数为零。若 $f(t_0)\ne0$，由连续性可在 $[0,1]$ 内取正长度闭区间 $[u,v]$，使 $|f|\ge |f(t_0)|/2$ 在其上成立。

> 续见 proofs/imp.continuous-integral-norm.3.md
