# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

**两次应用。** 先对任意欧氏开集用包含在其中的开球覆盖，非空有限交凸，故两种比较成立。再对流形用坐标邻域覆盖，每个非空有限交在其中一张卡下微分同胚于欧氏开集，适用第一步。于是 $H^k(I)$ 与 $H^k(j^*)$ 均为同构。二者与光滑映射的拉回相容，故 

> 续见 proofs/imp.mf2-de-rham.20.md
