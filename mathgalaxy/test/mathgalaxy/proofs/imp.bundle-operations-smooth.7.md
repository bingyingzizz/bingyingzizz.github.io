# 用公共平凡化引理构造逐纤维运算
`imp.bundle-operations-smooth` · 推出 · strong 边 · 根 `../`

`def.bundle-operations` 向量丛的逐纤维运算 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.bundle-operations-smooth` 丛运算的光滑结构

**第 2 条。** 由 `prop.pullback-bundle-smooth`，拉回的局部平凡化取自原平凡化。逐点有 $(f^*E)_x$ 与 $E_{f(x)}$ 的典范线性同构，故直和、对偶、张量积与外幂各自两种构造之间有自然的逐纤维线性同构（直和例如 $(x,(e,e'))\mapsto((x,e),(x,e'))$）。在相应诱导标架下它们及其逆均为恒等矩阵，因而是光滑丛同构。∎
