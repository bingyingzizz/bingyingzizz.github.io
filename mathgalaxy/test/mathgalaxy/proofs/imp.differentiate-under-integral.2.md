# 沿任意参数序列用控制收敛，沿差商方向作实投影
`imp.differentiate-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.mvt` Lagrange 中值定理 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `thm.differentiate-under-integral` 交换极限/导数与积分

**连续性。** 在 (a) 的假设下，先取该序列各项控制例外零集与逐点收敛例外零集的可数并，得一个可测零集。在其补集上 $f(\cdot,t_n)$ 逐点收敛到 $f(\cdot,t_0)$，其模受同一个可积函数控制。由控制收敛定理，$F(t_n)\to F(t_0)$，故 $F$ 在 $t_0$ 连续。

> 续见 proofs/imp.differentiate-under-integral.3.md
