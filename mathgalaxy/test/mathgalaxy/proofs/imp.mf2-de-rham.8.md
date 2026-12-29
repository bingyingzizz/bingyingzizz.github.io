# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

各仿射映射都能延拓到仿射包，故复合后仍逐点可光滑延拓。由 `lem.subdivision-mesh`，正维时网径每次至多乘 $q/(q+1)$，零维单形本来就是小单形。对每个单形将覆盖拉回到紧参数单形，由 `lem.lebesgue-number` 取 Lebesgue 数，得每条有限链经足够多次细分后变小。令 

> 续见 proofs/imp.mf2-de-rham.9.md
