# 正负部积分分别给出测度
`imp.signed-density-ac` · 推出 · strong 边 · 根 `../`

`prop.measure-difference-signed` 正测度之差构造符号测度 + `thm.mct` 单调收敛定理 + `def.integral-over-set` 集合上的积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `def.integrable` 可积 / L¹ + `def.absolute-continuity` 绝对连续 + `def.complex-measure` 复测度 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.integral-gives-ac` 积分给出绝对连续测度

对任一非负可测函数 $h$，不交并示性函数是有限部分和的递增极限。乘以 $h$ 后应用单调收敛定理，得到 $E\mapsto\int_E h\,d\mu$ 是正测度。由 `prop.nonnegative-integral-order`，它在 $\mu$ 零集上取零。对 $f^+$ 和 $f^-$ 分别应用，两测度至少一个有限，故相减给出符号测度且关于 $\mu$ 绝对连续。差测度有限当且仅当两个总质量都有限，即绝对值积分有限。此时 $|f|=\infty$ 的集合为

> 续见 proofs/imp.signed-density-ac.2.md
