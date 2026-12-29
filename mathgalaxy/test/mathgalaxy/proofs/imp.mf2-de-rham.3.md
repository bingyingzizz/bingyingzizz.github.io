# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

$v_i^\varepsilon=(v_i,\varepsilon)$。取
$$P\sigma=\sum_{i=0}^q(-1)^i H\circ(\sigma\times1)\circ[v_0^0,\ldots,v_i^0,v_i^1,\ldots,v_q^1],$$
方括号表示按顶点次序确定的仿射单形。展开边界时，删去重复指标的一端所得的内面与相邻项抵消，只剩顶面减底面；删去其余顶点的面正是 $-P\partial\sigma$。

> 续见 proofs/imp.mf2-de-rham.4.md
