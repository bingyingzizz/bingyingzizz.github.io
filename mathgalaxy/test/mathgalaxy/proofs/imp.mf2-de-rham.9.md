# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

$D_m=\sum_{\ell=0}^{m-1}TS^\ell$，则 $1-S^m=\partial D_m+D_m\partial$。每个闭链与某条小闭链同调；若小闭链 $z=\partial c$，取 $S^mc$ 小，则 $z=\partial(S^mc+D_m z)$ 在小链内也为边界。故小链含入诱导同调同构。上述论证对实系数也成立。

> 续见 proofs/imp.mf2-de-rham.10.md
