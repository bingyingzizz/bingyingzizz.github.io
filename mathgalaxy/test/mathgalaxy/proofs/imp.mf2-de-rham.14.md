# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

- 形式取从属光滑单位分解 $\rho_\alpha$，令 $(K\xi)_{i_0\ldots i_{p-1}}=\sum_\alpha\rho_\alpha\xi_{\alpha i_0\ldots i_{p-1}}$。支集从属使每项可零延拓，和局部有限。交错求和中除删去首指标的项外均抵消，故 $\delta K+K\delta=1$。
- 对每个小单形 $\sigma$ 取包含其像的最小指标 

> 续见 proofs/imp.mf2-de-rham.15.md
