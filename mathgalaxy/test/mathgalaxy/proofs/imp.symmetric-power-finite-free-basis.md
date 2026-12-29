# 由多项式环得到单项式基
`imp.symmetric-power-finite-free-basis` · 推出 · strong 边 · 根 `../`

`prop.symmetric-algebra-components-universal` 对称代数的齐次分量与万有性质 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `def.polynomial-ring-over-ring` 交换环上的多项式环 → `prop.symmetric-power-finite-free-basis` 有限自由模对称幂的单项式基

先令无变量的多项式环为 $R$。对于 $n>0$，逐次在已有多项式环上加入一个变量：
$$R[X_1,\ldots,X_n]=(R[X_1,\ldots,X_{n-1}])[X_n].$$
由交换环上的一元多项式环的定义，关于末变量有唯一有限系数展开，各系数再按此前变量展开。归纳得到唯一有限支撑的多元指数系数族；乘法按卷积计算，所以单项式相乘就是逐坐标指数相加，常值 $1$ 为单位。于是，在模 $M$ 的给定基上指定 $e_i\mapsto X_i$，由自由模坐标与泛性质得到到 $R[X_1,\ldots,X_n]$ 的模同态，再由对称代数的万有

> 续见 proofs/imp.symmetric-power-finite-free-basis.2.md
