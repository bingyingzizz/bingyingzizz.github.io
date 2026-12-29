# 由不可约性把最大公因式条件化为整除，再比较次数
`imp.mg4h1-irreducible-inseparable` · 推出 · strong 边 · 根 `../`

`thm.multiple-root-gcd` 重根的最大公因式判据 + `def.irreducible-poly` 不可约多项式 + `def.formal-derivative` 形式导数 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `cor.irreducible-inseparable` 不可约多项式的重根判据

由重根判据，$f$ 在分裂域中有重根当且仅当 $\gcd(f,f^{\prime})\ne1$。因 $f$ 不可约，它的首一因子只有 $1$ 和 $f$ 除以首项系数所得的多项式，故这等价于 $f\mid f^{\prime}$。若形式导数非零，逐项求导可知它的次数严格低于 $\deg f$，由乘积次数公式，$f$ 不可能整除它。反之，$f$ 总整除零多项式，故所述条件等价于 $f^{\prime}=0$。

> 结论：域 $F$ 上的不可约多项式 $f$ 在分裂域中有重根，当且仅当其形式导数 $f^{\prime}=0$。
