# 分别更换形式代表和链代表
`imp.cohomology-integration-pairing` · 推出 · strong 边 · 根 `../`

`def.cohomology-class` 上同调类 + `def.de-rham-complex` de Rham 上同调 + `prop.boundary-squared-zero` 边界算子平方为零 + `prop.integral-chain-linear` 链上积分的双线性 + `thm.stokes-chain` 链上的 Stokes 定理 → `prop.cohomology-integration-pairing` 闭形式的积分配对

**更换链。** 同类的闭链为 $c+\partial b$，其中 $b$ 是 $k+1$ 维链。积分增量为 $\int_{\partial b}\omega=\int_b\mathrm d\omega=0$，因为 $\omega$ 闭。第一步对任一闭链成立，第二步对任一闭形式成立，故可依次更换两个代表。

最后，由 `prop.integral-chain-linear`，积分对形式和对链都保持加法，取类后仍然如此。
