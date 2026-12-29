# 固定中心点的 Moser 同伦
`imp.darboux` · 推出 · strong 边 · 根 `../`

`thm.symplectic-normal-form` 辛标准形定理 + `lem.poincare-lemma` Poincaré 引理 + `thm.maximal-flow` 极大流定理 + `thm.cartan-formula` Cartan 公式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 → `thm.darboux` Darboux 定理

**保持拉回。** 在时刻 $t$ 把 $\varphi_{t+h}$ 分解为 $\varphi_t$ 后接从 $t$ 到 $t+h$ 的流 $\psi_h$。由拉回的复合律，$\varphi_{t+h}^*\omega_{t+h}=\varphi_t^*\psi_h^*\omega_{t+h}$。在坐标中，$\psi_h^*\omega_t$ 的系数只涉及 $\omega_t$ 的系数在 $\psi_h$ 处的值和 $\psi_h$ 的一阶空间偏导。因 $\psi_0$ 是恒等映射且 $\partial_h\psi_h|_{h=0}=X_t$，这些系数在 $h=0$ 处的导数与固定 $t$ 后自治场 $X_t$ 的流给出的相同，即 Lie 导数 $\mathcal L_{X_t}\omega_t$。形

> 续见 proofs/imp.darboux.5.md
