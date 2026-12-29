# 沿任意参数序列用控制收敛，沿差商方向作实投影
`imp.differentiate-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.mvt` Lagrange 中值定理 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `thm.differentiate-under-integral` 交换极限/导数与积分

按复积分的定义对实、虚部应用实积分的线性性，知 $h_n$ 可积，且 $\int h_n\,d\mu=(F(t_n)-F(t_0))/(t_n-t_0)$。差商逐点趋于 $\partial_t f(x,t_0)$，故此极限可测。

> 续见 proofs/imp.differentiate-under-integral.5.md
