# 由切映射的链式法则和局部坐标验证拉回运算律
`imp.pullback-form-manifold` · 推出 · strong 边 · 根 `../`

`prop.differential-chain-rule` 切映射的链式法则 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-forms` 拉回（开集间） + `def.pullback-form-manifold` 流形上微分形式的拉回 → `prop.pullback-form-manifold` 拉回的光滑性与运算律

由欧氏开集上的 `prop.pullback-forms`，线性、函数复合公式和保持楔积都在每张卡上成立，因而在整个流形上成立。特别地，$(F^*\mathrm da)_p(v)=\mathrm da_{F(p)}(\mathrm dF_pv)=\mathrm d(a\circ F)_p(v)$。

`prop.exterior-derivative-manifold` 给出 $\mathrm d^2F^i=0$。对上式逐项用分次乘积法则，含 $\mathrm d^2F^i$ 的项都消失，剩下
$$\mathrm d(F^*\omega)=\sum_I\mathrm d(a_I\circ F)\wedge F^*(\mathrm dy^I)=F^*\left(\sum_I\mathrm da_I\wedge\mathrm dy^I\right)=F^*(\mathrm d\omega).$$
外微分的换卡相容性保证此局部计算给出全局等式。

> 续见 proofs/imp.pullback-form-manifold.3.md
