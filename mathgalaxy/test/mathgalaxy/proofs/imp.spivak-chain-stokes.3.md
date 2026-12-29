# 拉回到方块 + 方块上的公式 $\implies$ 链上的 Stokes
`imp.spivak-chain-stokes` · 推出 · strong 边 · 根 `../`

`prop.pullback-form-manifold` 拉回的光滑性与运算律 + `lem.single-cube-stokes` 方块上的 Stokes 公式 + `def.integral-on-chain` 链上的积分 + `def.boundary-operator` 方块链边界算子 + `prop.integral-chain-linear` 链上积分的双线性 → `thm.stokes-chain` 链上的 Stokes 定理

三处等号依次是：$\partial I^{k}$ 的定义、链上积分的定义、$\partial c$ 的定义。拼起来得 $\int_{c}\mathrm{d}\omega = \int_{\partial c}\omega$。

**链情形。** 设 $c = \sum_{l}n_{l}c_{l}$。由 $\partial$ 与 $\int$ 在链上都线性（`prop.integral-chain-linear`）：

$$\int_{\partial c}\omega = \sum_{l}n_{l}\int_{\partial c_{l}}\omega = \sum_{l}n_{l}\int_{c_{l}}\mathrm{d}\omega = \int_{c}\mathrm{d}\omega .$$

∎
