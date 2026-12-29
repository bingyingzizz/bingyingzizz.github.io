# 固定中心点的 Moser 同伦
`imp.darboux` · 推出 · strong 边 · 根 `../`

`thm.symplectic-normal-form` 辛标准形定理 + `lem.poincare-lemma` Poincaré 引理 + `thm.maximal-flow` 极大流定理 + `thm.cartan-formula` Cartan 公式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 → `thm.darboux` Darboux 定理

**使基点固定。** 在球上用 Poincaré 引理写 $\eta=\mathrm d\beta$。将 $\beta(0)$ 延为常系数一形式 $\lambda$，取 $\alpha=\beta-\lambda$，则 $\mathrm d\alpha=\eta$ 且 $\alpha(0)=0$。令 $\iota_{X_t}\omega_t=-\alpha$。非退化性给出光滑时变向量场，且 $X_t(0)=0$。

> 续见 proofs/imp.darboux.3.md
