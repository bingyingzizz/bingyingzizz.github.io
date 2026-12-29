# 取所有 Hausdorff 商所对应的等价关系的交
`imp.hausdorff-reflective` · 推出 · strong 边 · 根 `../`

`def.hausdorff` Hausdorff 空间 + `def.reflective-subcategory` 反射子范畴 + `def.quotient-topology` 商拓扑 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.hausdorff-reflective` Hausdorff 空间是反射子范畴

令 $\mathcal R$ 为 $X$ 上使商空间 $X/R$ 为 Hausdorff 空间的所有等价关系 $R$ 组成的集合。它是 $\mathcal P(X\times X)$ 的子集，且包含全关系，因为全关系的商至多有一个点。令 $E=\bigcap_{R\in\mathcal R}R$，这是等价关系。

> 续见 proofs/imp.hausdorff-reflective.2.md
