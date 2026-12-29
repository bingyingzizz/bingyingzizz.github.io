# 在两个生成元上指定不相容的像，再在原点取值
`imp.divisible-not-injective` · 推出 · strong 边 · 根 `../`

`def.divisible-module` 可除模 + `def.injective-module` 内射模 + `def.field-of-fractions` 分式域 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 → `ex.divisible-not-injective` 可除但不内射的模

由 `prop.polynomial-ring-domain`，$k[y]$ 是整环。再由 `prop.polynomial-over-domain`，$R=k[y][x]$ 也是整环，故分式域 $K$ 存在，$R$ 的非零因子就是非零元。

**可除性。** 任取 $u\in K$ 与非零的 $a\in R$。因 $a(u/a+R)=u+R$，乘 $a$ 在 $K/R$ 上是满射。

> 续见 proofs/imp.divisible-not-injective.2.md
