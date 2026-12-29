# 把多项式的系数收入一个有限扩张
`imp.mg4h1-algebraic-transitivity` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 → `prop.algebraic-transitivity` 代数扩张的传递性

任取 $\alpha\in K$。它在 $E$ 上代数，故有首一多项式 $X^n+a_{n-1}X^{n-1}+\cdots+a_0\in E[X]$ 以 $\alpha$ 为根。令 $L=F(a_0,\ldots,a_{n-1})$。各系数在 $F$ 上代数，由有限扩张的刻画，$L/F$ 有限。上述多项式的系数都在 $L$ 中，故 $\alpha$ 在 $L$ 上代数。由单生成代数扩张的次数公式，$L(\alpha)/L$ 有限。由塔式次数公式，$L(\alpha)/F$ 有限。再由有限扩张的刻画，$\alpha$ 在 $F$ 上代数。
