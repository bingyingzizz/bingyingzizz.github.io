# 连续函数逼近与极大不等式
`imp.lebesgue-differentiation` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.maximal-theorem` 极大定理 + `thm.approximation-L1` L¹ 里的逼近 + `lem.average-continuous` 平均算子联合连续 + `prop.markov-integral` Markov 不等式 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.maximal-function` 极大函数 + `def.average-operator` 平均算子 Aᵣ + `prop.measure-basic` 测度的基本性质 + `def.locally-integrable` 局部可积 → `thm.lebesgue-differentiation` Lebesgue 微分定理

**⑥ 令 $\varepsilon \to 0$。** 右边对**任意** $\varepsilon > 0$ 成立，故 $m(E_\alpha) = 0$ 对一切 $\alpha > 0$ 成立。于是

$$\lim_{r\downarrow0} A_r f(x)=f(x)\qquad\Bigl(\forall x\notin\bigcup_{m=1}^\infty E_{1/m}\Bigr)$$

> 续见 proofs/imp.lebesgue-differentiation.15.md
