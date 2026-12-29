# 平均振荡的比较估计
`imp.differentiation-general` · 推出 · strong 边 · 根 `../`

`def.lebesgue-set` Lebesgue 集 + `def.shrinks-nicely` 可缩族 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.locally-integrable` 局部可积 → `thm.differentiation-general` 可缩族的微分定理

**③ 第二个极限。** 每个集合都包含在有界球内，故局部可积函数在它上面可积。对实部和虚部分别用积分线性性，把常数项移入积分，再用 `prop.integral-abs-ineq`，得

$$| \frac{1}{m(E_r)} \int_{E_r} f - f(x) | \le \frac{1}{m(E_r)} \int_{E_r} |f(y) - f(x)| dy \to 0$$

即得 $\frac{1}{m(E_r)} \int_{E_r} f dy \to f(x)$。∎

> 把积分域放大到球上，再用可缩族的测度下界，便能用球上 $|f(y) - f(x)|$ 的平均值控制误差。这正是 Lebesgue 点定义中取绝对值的用处。
