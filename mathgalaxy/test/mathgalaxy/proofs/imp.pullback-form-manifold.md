# 由切映射的链式法则和局部坐标验证拉回运算律
`imp.pullback-form-manifold` · 推出 · strong 边 · 根 `../`

`prop.differential-chain-rule` 切映射的链式法则 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-forms` 拉回（开集间） + `def.pullback-form-manifold` 流形上微分形式的拉回 → `prop.pullback-form-manifold` 拉回的光滑性与运算律

取坐标卡 $(U,x)$ 和 $(V,y)$，使 $F(U)\subseteq V$，写 $F^i=y^i\circ F$。按 `def.pullback-form-manifold`，把 $\mathrm dF_p$ 代入 $\omega_{F(p)}$ 的每个变量，所得表达式在坐标中恰是欧氏开集间的拉回。具体地，若 $\omega=\sum_I a_I\,\mathrm dy^I$，则
$$F^*\omega=\sum_I(a_I\circ F)\,\mathrm dF^{i_1}\wedge\cdots\wedge\mathrm dF^{i_k}.$$
各项系数由光滑函数及其偏导数经有限次和、积得到，故拉回光滑。

> 续见 proofs/imp.pullback-form-manifold.2.md
