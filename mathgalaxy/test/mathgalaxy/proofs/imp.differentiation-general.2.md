# 平均振荡的比较估计
`imp.differentiation-general` · 推出 · strong 边 · 根 `../`

`def.lebesgue-set` Lebesgue 集 + `def.shrinks-nicely` 可缩族 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.locally-integrable` 局部可积 → `thm.differentiation-general` 可缩族的微分定理

$$\frac{1}{m(E_r)} \int_{E_r} |f(y) - f(x)| dy \le \frac{1}{m(E_r)} \int_{B(x, r)} |f(y) - f(x)| dy \le \frac{1}{\alpha\, m(B(x, r))} \int_{B(x, r)} |f(y) - f(x)| dy$$

**② 收尾。** 由 $x \in L_f$ 的定义，最右边当 $r \to 0$ 时趋于 0。故第一个极限为 0。

> 续见 proofs/imp.differentiation-general.3.md
