# 沿任意参数序列用控制收敛，沿差商方向作实投影
`imp.differentiate-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.mvt` Lagrange 中值定理 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `thm.differentiate-under-integral` 交换极限/导数与积分

**求导。** 在 (b) 的假设下，将所有截面 $f(\cdot,t)$ 在共同可测零集 $N$ 上统一改为零，并令 $g$ 在该集上取零。所有截面积分不变；在零集上参数函数恒为零，故差商和偏导数也为零。之后令

$$h_n(x)=\frac{f(x,t_n)-f(x,t_0)}{t_n-t_0}.$$

> 续见 proofs/imp.differentiate-under-integral.4.md
