# 把标量域换成中心，再比较维数
`imp.finite-dimensional-simple-central-over-center` · 推出 · strong 边 · 根 `../`

`lem.center-simple-ring-field` 单环的中心是域 + `def.simple-algebra` 单代数 + `def.central-simple-algebra` 中心单代数 → `cor.finite-dimensional-simple-central-over-center` 单代数在中心上中心单

$A$ 含幺，故环的双边理想自动对 $F$ 的数乘封闭（$\lambda x=(\lambda\cdot1)x$），于是 $A$ 作为环也是单环。由单环的中心是域，$K$ 是域；代数结构映射的像在中心里，故 $F\cdot1\subseteq K$。

$A$ 是 $K$-向量空间。$K$ 上线性无关的元素组在 $F$ 上也线性无关，故 $\dim_KA\le\dim_FA<\infty$。$A$ 作为环单，中心恰为 $K$，所以是 $K$ 上的中心单代数。

按定义，$A$ 在 $F$ 上中心单当且仅当结构映射 $F\to Z(A)$ 是同构，即 $K=F\cdot1$。$\blacksquare$

> 结论：有限维含幺单 $F$-代数 $A$ 的中心 $K$ 是含 $F\cdot1$ 的域，$A$ 是 $K$ 上的中心单代数。它在 $F$ 上中心单，当且仅当 $K=F\cdot1$。
