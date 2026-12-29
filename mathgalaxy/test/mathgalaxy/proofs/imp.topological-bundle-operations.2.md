# 用诱导坐标的连续换图验证丛拓扑
`imp.topological-bundle-operations` · 推出 · strong 边 · 根 `../`

`def.topological-bundle-operations` 拓扑向量丛的逐纤维运算 + `def.transition-function` 转移函数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 → `prop.topological-bundle-operations` 逐纤维运算的连续换图

按 `def.transition-function`，坐标列在换图时乘 $g$ 或 $h$，正反两个方向的各矩阵元都连续。并列给出分块对角矩阵。对偶坐标须保持配对，故作用的是逆映射的对偶，正秩时由 `prop.dual-map-transpose` 得逆转置，零秩时是唯一的零维同构。纯张量上逐因子换坐标，系数是两矩阵元的乘积；外积上逐项展开，系数是子式，零次取恒等。因此每个换图和逆换图都连续。

> 续见 proofs/imp.topological-bundle-operations.3.md
