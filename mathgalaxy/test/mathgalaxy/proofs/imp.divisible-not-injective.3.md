# 在两个生成元上指定不相容的像，再在原点取值
`imp.divisible-not-injective` · 推出 · strong 边 · 根 `../`

`def.divisible-module` 可除模 + `def.injective-module` 内射模 + `def.field-of-fractions` 分式域 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 → `ex.divisible-not-injective` 可除但不内射的模

**不能延拓。** 设 $g:R\to K/R$ 延拓 $h$，写 $g(1)=q+R$。由 $xg(1)=h(x)=0$ 得 $c=xq\in R$。由 $yg(1)=h(y)$ 得 $yq-1/x\in R$，乘以 $x$ 后有 $yc-1\in xR$。在原点取值，左边得 $-1$，而 $xR$ 中的多项式都得零，矛盾。故 $K/R$ 不满足内射性。∎
