# 固定中心点的 Moser 同伦
`imp.darboux` · 推出 · strong 边 · 根 `../`

`thm.symplectic-normal-form` 辛标准形定理 + `lem.poincare-lemma` Poincaré 引理 + `thm.maximal-flow` 极大流定理 + `thm.cartan-formula` Cartan 公式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 → `thm.darboux` Darboux 定理

式本身的变化另给出 $\partial_t\omega_t=\eta$。由 Cartan 公式和 $\mathrm d\omega_t=0$，
$$\frac{\mathrm d}{\mathrm dt}\varphi_t^*\omega_t=\varphi_t^*(\eta+\mathcal L_{X_t}\omega_t)=\varphi_t^*(\eta-\mathrm d\alpha)=0.$$
故 $\varphi_1^*\omega=\omega_0$，在像上取原坐标与 $\varphi_1^{-1}$ 的复合即得所求。

> 线性标准形在基点给出初始坐标。选取满足 $\mathrm d\alpha=\eta$ 且在基点为零的一形式 $\alpha$，使时变流固定中心点。
