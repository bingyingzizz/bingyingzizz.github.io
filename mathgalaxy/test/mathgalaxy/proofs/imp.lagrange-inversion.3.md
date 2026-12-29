# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

系数仍在 $R$ 中。恒等式两端的每一项也都含有原环系数，因此等式在原环中成立。这里乘以形式变量只表示将系数向高次移动一位。上述整数系数多项式环是整环，因为任意两个非零多项式合计只含有限个变量，逐个添加变量时两个非零多项式的首项系数之积始终非零。由 `prop.fraction-field-universal`，该环嵌入它的分式域 $K$，在 $K$ 中 $\varphi_0\ne0$ 且 $\operatorname{char}K=0$。

> 续见 proofs/imp.lagrange-inversion.4.md
