# 从简单函数中删去例外零集
`imp.nonnegative-integral-order` · 推出 · strong 边 · 根 `../`

`def.integral-nonneg` 非负函数的积分 + `def.ae` 几乎处处 + `prop.simple-integral-props` 简单函数积分的性质 → `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性

取可测零集 $N$ 使 $f\le g$ 在 $N^c$ 成立。对任一非负简单函数 $\varphi\le f$，各层与 $N$ 的交均为零集，故 $\int\varphi=\int\varphi\mathbf1_{N^c}\le\int g$。取上确界即得结论。交换 $f,g$ 得相等情形。由于 $f\mathbf1_E$ 几乎处处等于零，最后一式随之成立。
