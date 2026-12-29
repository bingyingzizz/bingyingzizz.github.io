# 逐列消元，再由列间线性关系确定主元位置和其余列
`imp.rref-unique` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `def.column-space` 列空间 + `def.reduced-row-echelon-form` 行简化阶梯形 → `thm.rref-unique` 行简化阶梯形的存在唯一性

因此主元下标由原矩阵唯一决定。原矩阵对应的列线性无关并张成列空间，其个数就是秩。每个其他列在这组基下的坐标也唯一，化简后这些坐标恰为该列在各主元行上的元素，其余元素全为零。故 $R$ 唯一，零矩阵时同样成立。
