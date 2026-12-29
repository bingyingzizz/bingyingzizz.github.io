# 逐字母求值，再用延拓唯一性验证函子律
`imp.free-group-universal` · 推出 · strong 边 · 根 `../`

`prop.free-word-reduction` 自由群的约化正规形 + `def.group-hom` 群同态 + `def.functor` 函子 + `def.adjoint` 伴随函子 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `def.free-group-universal` 自由群的泛性质

**延拓。** 将字 $w=s_1^{\varepsilon_1}\cdots s_n^{\varepsilon_n}$（$\varepsilon_i\in\{1,-1\}$）送到有序乘积 $f(s_1)^{\varepsilon_1}\cdots f(s_n)^{\varepsilon_n}$，空字送到单位元。每次删去相邻互逆字母都不改变乘积。由约化正规形，先拼接再约化所得字的值等于两个值的乘积，所以这给出一个群同态。它在每个单字母生成元上取规定的值。

**唯一性。** 由群同态保单位元与逆元，任何延拓都必须按上述乘积求值。限制与延拓互逆。

> 续见 proofs/imp.free-group-universal.2.md
