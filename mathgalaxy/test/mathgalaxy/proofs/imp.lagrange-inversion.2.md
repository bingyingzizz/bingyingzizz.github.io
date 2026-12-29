# Lagrange 反演的证明（形式 Laurent 级数与万有系数）
`imp.lagrange-inversion` · 推出 · strong 边 · 根 `../`

`prop.formal-series-laws` 形式幂级数的运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.ring-unitization` 非含幺环的单位化 + `thm.induction` 归纳原理与递推定义 → `thm.lagrange-inversion` Lagrange 反演公式

**归约到特征零的域。** 由递归式，$w_n$ 以及 $[x^n]H(w)$ 都是 $\varphi_i$、$H$ 的系数的整系数多项式，右端 $[t^{n-1}]H'\varphi^n$ 也是。所以只需在多项式环 $\mathbb{Z}[\varphi_0,\varphi_1,\ldots,h_0,h_1,\ldots]$（$\varphi_i,h_i$ 为不定元）中证明恒等式，再将不定元替换为给定系数。若 $R$ 无幺，先按 `prop.ring-unitization` 把它作为理想嵌入含幺环 $R\oplus\mathbb Z$，乘法为 $(r,a)(s,b)=(rs+as+br,ab)$。因 $R$ 交换，扩大的环也交换。这样可以在加幺环中使用代入同态。递推式中的每一项都含有原环系数，故解的

> 续见 proofs/imp.lagrange-inversion.3.md
