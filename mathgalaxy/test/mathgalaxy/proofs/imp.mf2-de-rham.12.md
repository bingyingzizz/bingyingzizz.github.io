# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

**开覆盖比较。** 采用 `def.bicomplex` 的交换微分约定。对形式、连续实值上链、光滑实值上链三个复形 $A^\bullet$ 分别取
$$B^{p,q}=\prod_{i_0<\cdots<i_p}A^q(U_{i_0}\cap\cdots\cap U_{i_p}),\qquad p,q\ge0.$$
由 `thm.wellordering` 给指标集选定良序，分量按交错性延拓，重复指标取零。水平微分 

> 续见 proofs/imp.mf2-de-rham.13.md
