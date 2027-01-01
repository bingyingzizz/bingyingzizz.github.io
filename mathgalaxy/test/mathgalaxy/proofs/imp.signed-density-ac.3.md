# 正负部积分分别给出测度
`imp.signed-density-ac` · 推出 · strong 边 · 根 `../`

`prop.measure-difference-signed` 正测度之差构造符号测度 + `thm.mct` 单调收敛定理 + `def.integral-over-set` 集合上的积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `def.integrable` 可积 / L¹ + `def.absolute-continuity` 绝对连续 + `def.complex-measure` 复测度 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.integral-gives-ac` 积分给出绝对连续测度

设 $f\in L^1(\mu)$ 取复值，对实部和虚部分别应用已证结论，得到两个有限符号测度，它们都关于 $\mu$ 绝对连续。按实部、虚部合并，$\nu$ 可数可加，且在 $\mu$ 零集上取零。对两两不交的 $E_j$，由 `prop.integral-abs-ineq` 得
$$\sum_j|\nu(E_j)|\le\sum_j\int_{E_j}|f|\,d\mu\le\int|f|\,d\mu<\infty,$$
所以级数绝对收敛，$\nu$ 是复测度。
