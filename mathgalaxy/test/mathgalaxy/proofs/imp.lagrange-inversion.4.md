# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

**在 $K$ 上证明。** 因 $\varphi_0$ 在 $K$ 中可逆，由 `prop.formal-series-laws` 知 $\varphi$ 是单位。令 $f(t):=t/\varphi(t)=\varphi_0^{-1}t+\cdots$。解 $w$ 满足 $f(w(x))=x$。$w$ 的一次系数 $\varphi_0\ne0$，可以逐项解出 $g(x)=\sum_{j\ge1}g_jx^j$ 使 $w(g(x))=x$。事实上，$[x^j]w(g(x))$ 中含 $g_j$ 的项只有 $\varphi_0g_j$，其余只含先前求出的系数，因此每一步都能唯一解出 $g_j$。由于所有内层级数的常数项都是零，计算至任意固定次数只需截断到该次数，对多项式代入使用结合律即可。于是 

> 续见 proofs/imp.lagrange-inversion.5.md
