# 由多项式环得到单项式基
`imp.symmetric-power-finite-free-basis` · 推出 · strong 边 · 根 `../`

`prop.symmetric-algebra-components-universal` 对称代数的齐次分量与万有性质 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `def.polynomial-ring-over-ring` 交换环上的多项式环 → `prop.symmetric-power-finite-free-basis` 有限自由模对称幂的单项式基

多项式按单项式有唯一有限展开，所以固定总次数的单项式像构成基。若 $n>0$，在 $k+n-1$ 个位置中选出 $n-1$ 个隔板位置，唯一给出非负整数指数向量，故个数为 $\binom{n+k-1}{n-1}=\binom{n+k-1}{k}$（后二者也由取补集对应）。$n=0$ 时只有常数多项式，结论亦成立。
