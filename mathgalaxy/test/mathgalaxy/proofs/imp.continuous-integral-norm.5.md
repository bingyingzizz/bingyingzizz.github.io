# 把连续过渡压缩到一点
`imp.continuous-integral-norm` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.real-complete-metric` ℝ 是完备度量空间 + `thm.ck-complete` C(K,E) 完备 + `thm.evt` 最值定理 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.norm` 范数 + `def.complete` 完备 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 → `ex.continuous-integral-norm` 连续函数的积分范数

**排除连续极限。** 若 $f_n$ 依积分范数收敛到 $f\in V$，则任取 $0<b<a$，充分大的 $n$ 满足
$$\int_0^b|f(t)|\,\mathrm dt\le\|f-f_n\|_1,\qquad
\int_a^1|f(t)-1|\,\mathrm dt\le\|f-f_n\|_1.$$
令 $n$ 趋于无穷，两积分都为零。由前面的正性论证，$f$ 在 $[0,b]$ 上恒为零，在 $[a,1]$ 上恒为一。因 $b$ 可任意逼近 $a$，左连续性给出 $f(a)=0$，与 $f(a)=1$ 矛盾。因此这个 Cauchy 列在 $V$ 中没有极限，按完备性的定义

> 续见 proofs/imp.continuous-integral-norm.6.md
