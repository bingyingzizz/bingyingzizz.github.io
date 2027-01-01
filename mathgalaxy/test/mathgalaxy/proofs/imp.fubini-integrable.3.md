# 先控制绝对值，再分别积分实部与虚部的正负部分
`imp.fubini-integrable` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-complex` 复函数的积分 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `def.integral-real` 扩充实值函数的积分 + `prop.integrable-domination` 可积控制判据 → `thm.fubini-tonelli` Fubini 定理

于是补零后的 $G=G_1-G_2+i(G_3-G_4)$。由 `prop.L1-vector-space`、`prop.integrability-criteria` 和复积分定义，$G$ 可积，且 $\int_XG\,d\mu=\int f\,dm$。对 $H$ 改用零集 $\{y:\int_X|f^y|\,d\mu=\infty\}$，同理可得另一等式。
