# 用公共平凡化引理构造逐纤维运算
`imp.bundle-operations-smooth` · 推出 · strong 边 · 根 `../`

`def.bundle-operations` 向量丛的逐纤维运算 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.bundle-operations-smooth` 丛运算的光滑结构

映射的复合，所以 $G_{\alpha\beta}$ 分别为 $g_{\alpha\beta}\oplus g'_{\alpha\beta}$、$g_{\alpha\beta}\otimes g'_{\alpha\beta}$ 与 $\Lambda^jg_{\alpha\beta}$，它们的矩阵元是 $g_{\alpha\beta},g'_{\alpha\beta}$ 的矩阵元的多项式。对偶情形中，$G_{\alpha\beta}=(\Phi_{\alpha,p}^{-1})^*\Phi_{\beta,p}^*=(g_{\alpha\beta}^{-1})^*$。当原丛的秩为正时，由 `prop.dual-map-transpose`，它的矩阵是 

> 续见 proofs/imp.bundle-operations-smooth.4.md
