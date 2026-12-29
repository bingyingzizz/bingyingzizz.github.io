# 连续函数逼近与极大不等式
`imp.lebesgue-differentiation` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.maximal-theorem` 极大定理 + `thm.approximation-L1` L¹ 里的逼近 + `lem.average-continuous` 平均算子联合连续 + `prop.markov-integral` Markov 不等式 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.maximal-function` 极大函数 + `def.average-operator` 平均算子 Aᵣ + `prop.measure-basic` 测度的基本性质 + `def.locally-integrable` 局部可积 → `thm.lebesgue-differentiation` Lebesgue 微分定理

**② 用连续函数逼近。** 给定 $\varepsilon > 0$，由 `thm.approximation-L1`，取**连续函数** $g$ 使

$$\int |g(y) - f(y)| dy < \varepsilon$$

> 续见 proofs/imp.lebesgue-differentiation.4.md
