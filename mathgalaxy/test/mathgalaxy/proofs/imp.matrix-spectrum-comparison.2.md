# 从有限维算子范数与矩阵可逆判据比较两种谱半径
`imp.matrix-spectrum-comparison` · 推出 · strong 边 · 根 `../`

`prop.operator-algebra` 算子乘法的范数不等式 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `prop.det-invertible` 行列式非零与可逆性 + `thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `def.spectral-radius` 谱半径 + `def.banach-spectral-radius` Banach 代数谱半径 → `prop.matrix-spectrum-comparison` 矩阵谱的特化

征值集。由 `thm.banach-spectrum-compact`，该集合非空且紧；取模趋向其上确界的谱点列，再取收敛于谱内点的子列，由模连续即得最大值。把这个集合代入 `def.banach-spectral-radius` 比较 `def.spectral-radius` 的定义，二者相同。
