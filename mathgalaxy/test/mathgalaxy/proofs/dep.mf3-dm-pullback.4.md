# 用拉回验证换卡相容性，用截断函数证明唯一性
`dep.mf3-dm-pullback` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `def.exterior-derivative-manifold` 流形上的外微分 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.exterior-derivative-manifold` 外微分的良定性与运算律

现在取 $U$ 为坐标域，把局部系数 $a_I$ 和坐标函数 $x^j$ 分别乘 $\chi$ 后按零延拓为全局函数 $A_I,X^j$。它们在 $p$ 附近等于原函数。全局形式 $\sum_I A_I\,dX^I$ 在该邻域与 $\omega$ 相同，且 $D'(dX^j)=(D')^2X^j=0$。由局部性及乘积法则，$(D'\omega)_p=\sum_I(da_I\wedge dx^I)_p$，即与构造的外微分相同。

> 续见 proofs/dep.mf3-dm-pullback.5.md
