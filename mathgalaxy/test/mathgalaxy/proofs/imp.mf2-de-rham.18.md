# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

分量取代表可知上同调与这些积交换。由同一引理第二条，总复形之间的映射是拟同构。交换方块中其余三边在上同调上均可逆，因此增广端的比较映射也可逆。再经上一步小链比较，便得到全局 $I$ 与 $j^*$ 诱导的同构。

> 续见 proofs/imp.mf2-de-rham.19.md
