# 用公共平凡化引理构造逐纤维运算
`imp.bundle-operations-smooth` · 推出 · strong 边 · 根 `../`

`def.bundle-operations` 向量丛的逐纤维运算 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.bundle-operations-smooth` 丛运算的光滑结构

$(g_{\alpha\beta}^{-1})^{\mathsf T}$；秩为零时，零维空间的唯一线性自同构在空基下的矩阵是唯一的空方阵，转置与取逆仍为该空方阵，所以同一公式也成立。由 `lem.matrix-inverse-regularity`，逆矩阵光滑，转置是线性映射，所得矩阵亦光滑。所以各 $G_{\alpha\beta}$ 都光滑。$j=k$ 时，$\Lambda^kg_{\alpha\beta}$ 是一阶矩阵 $\det g_{\alpha\beta}$。秩为零时，零次外幂的基

> 续见 proofs/imp.bundle-operations-smooth.5.md
