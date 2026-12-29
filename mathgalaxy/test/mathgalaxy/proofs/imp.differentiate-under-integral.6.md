# 沿任意参数序列用控制收敛，沿差商方向作实投影
`imp.differentiate-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.mvt` Lagrange 中值定理 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 → `thm.differentiate-under-integral` 交换极限/导数与积分

$$|h_n(x)|=\frac{\varphi(t_n)-\varphi(t_0)}{t_n-t_0}=\operatorname{Re}(u\,\partial_t f(x,s))\le g(x).$$

差商为零时此界也成立。由控制收敛定理，偏导数在 $t_0$ 的截面可积，并且

$$\lim_n\frac{F(t_n)-F(t_0)}{t_n-t_0}=\int_X\partial_t f(x,t_0)\,d\mu(x).$$

右端与所取序列无关，故导数存在且等于该积分。
