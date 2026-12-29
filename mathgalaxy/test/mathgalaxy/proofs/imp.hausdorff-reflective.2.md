# 取所有 Hausdorff 商所对应的等价关系的交
`imp.hausdorff-reflective` · 推出 · strong 边 · 根 `../`

`def.hausdorff` Hausdorff 空间 + `def.reflective-subcategory` 反射子范畴 + `def.quotient-topology` 商拓扑 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.hausdorff-reflective` Hausdorff 空间是反射子范畴

**识别商关系。** 每个商映射 $q_R:X\to X/R$ 都是到 Hausdorff 空间的连续映射，所以 $x\sim y$ 推出 $(x,y)\in E$。反过来，任给到 Hausdorff 空间的连续映射 $f:X\to H$，令 $R_f$ 为它的同纤维关系。诱导的单射 $X/R_f\to H$ 由 `prop.quotient-continuity` 连续，拉回不交开邻域可知 $X/R_f$ 是 Hausdorff 空间。故 $R_f\in\mathcal R$，从而 $(x,y)\in E$ 推出 $f(x)=f(y)$。这就证明了 $E$ 与题中的关系相同。

> 续见 proofs/imp.hausdorff-reflective.3.md
