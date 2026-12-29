# 由切映射的链式法则和局部坐标验证拉回运算律
`imp.pullback-form-manifold` · 推出 · strong 边 · 根 `../`

`prop.differential-chain-rule` 切映射的链式法则 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-forms` 拉回（开集间） + `def.pullback-form-manifold` 流形上微分形式的拉回 → `prop.pullback-form-manifold` 拉回的光滑性与运算律

最后，将 `prop.differential-chain-rule` 中的链式法则 $\mathrm d(G\circ F)_p=\mathrm dG_{F(p)}\circ\mathrm dF_p$ 代入各个变量就给出 $(G\circ F)^*=F^*G^*$。恒等映射的切映射为恒等，故其拉回也是恒等。

带边时在所涉各点附近取坐标函数及形式系数的光滑延拓，按相同的欧氏公式计算；即使源内点映到目标边界，外部坐标延拓的链式法则仍适用。源、目标半空间上任何两延拓的导数在边界由内部等式的连续性确定，故拉回与其运算律不依赖延拓。
