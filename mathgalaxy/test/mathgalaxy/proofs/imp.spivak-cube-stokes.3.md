# 逐项积完一元导数 $\implies$ 方块上的 Stokes 公式
`imp.spivak-cube-stokes` · 推出 · strong 边 · 根 `../`

`thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.integral-on-chain` 链上的积分 + `def.boundary-operator` 方块链边界算子 + `def.exterior-derivative` 外微分（欧氏开集） → `lem.single-cube-stokes` 方块上的 Stokes 公式

而面少了一个坐标，$\mathrm{d}x^{1}\wedge\cdots\widehat{\mathrm{d}x^{i}}\cdots\wedge\mathrm{d}x^{k}$ 拉回后正好是面上的 $\mathrm{d}y^{1}\wedge\cdots\wedge\mathrm{d}y^{k-1}$。

于是

$$\int_{\partial I^{k}}\eta = \sum_{i=1}^{k}\sum_{\alpha=0}^{1}(-1)^{i+\alpha}(-1)^{i-1}\int_{I^{k-1}}f_{i}\big|_{x^{i}=\alpha} = \sum_{i=1}^{k}\Bigl[\int_{I^{k-1}}f_{i}\big|_{x^{i}=1}-\int_{I^{k-1}}f_{i}\big|_{x^{i}=0}\Bigr],$$

> 续见 proofs/imp.spivak-cube-stokes.4.md
