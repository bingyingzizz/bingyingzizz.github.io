# Jacobi 行列式同号 $\iff$ 处处非零的最高次形式
`imp.mf-volume-form-orientation` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `def.orientable-manifold` 可定向流形 + `def.volume-form` 体积形式 + `def.form-on-manifold` 微分形式 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.volume-form-orientation` 体积与定向

**（$\implies$）有定向就有体积形式。** 取定向图册 $\{(U_{\alpha},\varphi_{\alpha})\}$ 与从属于它的光滑单位分解 $\{\rho_{\alpha}\}$（`thm.smooth-partition-unity`，先加细成局部有限）。令

$$\omega := \sum_{\alpha}\rho_{\alpha}\,\varphi_{\alpha}^{\ast}\bigl(\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{n}\bigr),$$

其中 $\rho_{\alpha}$ 的支集包含在对应坐标域内，故每个加权形式在该坐标域外延拓为 $0$ 仍光滑。

> 续见 proofs/imp.mf-volume-form-orientation.2.md
