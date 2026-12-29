# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

故 $\partial P+P\partial=1-c_{a*}$，其中 $c_a$ 为常值映射。此构造保光滑性，单点的链复形每次只有一个生成元，正次边界交替为零和恒等。因此两种实值奇异上同调也只在零次留下常数。零单形上的积分就是函数取值，故 $I$ 与 $j^*$ 均诱导同构。

> 续见 proofs/imp.mf2-de-rham.5.md
