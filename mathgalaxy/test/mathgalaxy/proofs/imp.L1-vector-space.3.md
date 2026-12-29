# 由非负函数积分的可加性
`imp.L1-vector-space` · 推出 · strong 边 · 根 `../`

`def.integrable` 可积 / L¹ + `prop.nonnegative-integral-linearity` 非负积分的可加性与齐次性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-real` 扩充实值函数的积分 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `prop.L1-vector-space` L¹ 是向量空间

复值时由实部、虚部的可积性判据，分别应用实积分线性性得到加法和实数倍的线性性；若 $f=u+iv$，则 $if=-v+iu$，由复积分定义 $\int(if)=-\int v+i\int u=i\int f$，因而对任意复标量均线性。若两代表几乎处处相等，正负部或实虚部的正负部也如此，由非负积分的零集不变性，积分不变；逐点代数运算同样保持几乎处处相等，故均可下降到商。对实值 $f\le g$ 几乎处处，$g-f$ 几乎处处非负，积分非负，由线性性得实积分保序

> 续见 proofs/imp.L1-vector-space.4.md
