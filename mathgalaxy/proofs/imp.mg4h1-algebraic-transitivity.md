# 代数扩张的传递性
`imp.mg4h1-algebraic-transitivity` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 → `prop.algebraic-transitivity` 代数扩张的传递性

取 $\alpha\in K$，其在 $E$ 上的某个首一消去多项式的系数为 $a_0,\ldots,a_{n-1}\in E$。令 $L=F(a_0,\ldots,a_{n-1})$。各系数在 $F$ 上代数，故 $L/F$ 有限。$\alpha$ 在 $L$ 上代数，故 $L(\alpha)/L$ 有限。塔式次数公式得 $L(\alpha)/F$ 有限，故 $\alpha$ 在 $F$ 上代数。
