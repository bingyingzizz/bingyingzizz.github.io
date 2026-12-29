# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

维构造仿射推前。归纳看，第一个锥内是闭链（零次增广为零），故 $\partial S=S\partial$；由此第二个锥内也闭，故 $\partial T+T\partial=1-S$。将这些仿射单形与 $\sigma$ 复合即得两种链上的算子，都保持小链，尤其没有在流形中直接对光滑单形取锥。

> 续见 proofs/imp.mf2-de-rham.8.md
