# 用公共平凡化引理构造逐纤维运算
`imp.bundle-operations-smooth` · 推出 · strong 边 · 根 `../`

`def.bundle-operations` 向量丛的逐纤维运算 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.bundle-operations-smooth` 丛运算的光滑结构

在任一光滑丛结构中，诱导标架光滑时，其相对于已有平凡化的分量矩阵光滑且处处可逆；再次由 `lem.matrix-inverse-regularity` 得逆矩阵光滑，所以它对应于光滑平凡化。换用原丛的其他局部光滑标架时，诱导标架的换图仍是上述同类光滑矩阵，因此构造与标架的选择无关。

> 续见 proofs/imp.bundle-operations-smooth.7.md
