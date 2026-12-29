# 用链式法则计算转移映射并构造总空间拓扑
`imp.mf-tangent-bundle-smooth` · 推出 · strong 边 · 根 `../`

`def.manifold-chart` 图卡 + `def.tangent-space-manifold` 切空间 + `def.tangent-bundle` 切丛 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.tangent-bundle-smooth` 切丛的光滑结构

$$\Phi_{\beta} \circ \Phi_{\alpha}^{-1}(x,\xi) = \bigl(\psi\varphi^{-1}(x),\ \mathrm{d}(\psi\varphi^{-1})_{x}(\xi)\bigr),$$

其中 $\varphi = \varphi_{\alpha}$、$\psi = \varphi_{\beta}$。

理由：$\mathrm{d}(\psi)_{p} = \mathrm{d}(\psi\varphi^{-1})_{\varphi(p)} \circ \mathrm{d}(\varphi)_{p}$（链式法则），而 $\xi = \mathrm{d}(\varphi)_{p}(v)$，于是 $\mathrm{d}(\psi)_{p}(v) = \mathrm{d}(\psi\varphi^{-1})_{x}(\xi)$。

**光滑。** 第一分量 $\psi\varphi^{-1}$ 光滑（图册相容）；第二分量是「光滑矩阵值函数 $\mathrm{d}(\psi\varphi^{-1})$ 与 $\xi$ 的乘积」，在 $(x,\xi)$ 上光滑。

> 续见 proofs/imp.mf-tangent-bundle-smooth.3.md
