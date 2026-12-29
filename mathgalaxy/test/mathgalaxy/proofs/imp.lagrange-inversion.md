# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

**存在与唯一。** 要求 $w_0=0$。比较 $x^n$ 系数：$w_n=[x^{n-1}]\varphi(w)$，右端只含 $\varphi_0,\ldots,\varphi_{n-1}$ 与 $w_1,\ldots,w_{n-1}$，且是整系数多项式。故解递归地存在且唯一。

> 续见 proofs/imp.lagrange-inversion.2.md
