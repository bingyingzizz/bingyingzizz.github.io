# 拉回到方块 + 方块上的公式 $\implies$ 链上的 Stokes
`imp.spivak-chain-stokes` · 推出 · strong 边 · 根 `../`

`prop.pullback-form-manifold` 拉回的光滑性与运算律 + `lem.single-cube-stokes` 方块上的 Stokes 公式 + `def.integral-on-chain` 链上的积分 + `def.boundary-operator` 方块链边界算子 + `prop.integral-chain-linear` 链上积分的双线性 → `thm.stokes-chain` 链上的 Stokes 定理

再把 $\int_{\partial I^{k}}\eta$ 翻译回 $c$ 的语言：由 $\partial$ 的定义与拉回的复合律 $(c\circ I^{k}_{(i,\alpha)})^{\ast} = (I^{k}_{(i,\alpha)})^{\ast}c^{\ast}$，

$$\int_{\partial I^{k}}c^{\ast}\omega = \sum_{i,\alpha}(-1)^{i+\alpha}\int_{I^{k-1}}(I^{k}_{(i,\alpha)})^{\ast}c^{\ast}\omega = \sum_{i,\alpha}(-1)^{i+\alpha}\int_{c_{(i,\alpha)}}\omega = \int_{\partial c}\omega .$$

> 续见 proofs/imp.spivak-chain-stokes.3.md
