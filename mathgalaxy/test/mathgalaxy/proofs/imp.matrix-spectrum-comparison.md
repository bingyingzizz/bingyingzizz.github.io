# 从有限维算子范数与矩阵可逆判据比较两种谱半径
`imp.matrix-spectrum-comparison` · 推出 · strong 边 · 根 `../`

`prop.operator-algebra` 算子乘法的范数不等式 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `prop.det-invertible` 行列式非零与可逆性 + `thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `def.spectral-radius` 谱半径 + `def.banach-spectral-radius` Banach 代数谱半径 → `prop.matrix-spectrum-comparison` 矩阵谱的特化

在 $\mathbb C^n$ 上取给定的向量范数，矩阵代数以复合为乘法。由 `prop.operator-algebra`，其从属范数满足次乘性，且 $n\ge1$ 保证单位矩阵范数为一。矩阵空间有限维；按坐标最大模它完备（有限个复数坐标逐项完备），由 `thm.norm-equiv-finite-dim`，从属范数下也完备。于是它满足含幺复 Banach 代数的条件。
对 $\lambda\in\mathbb C$，由 `prop.det-invertible`，$\lambda I-A$ 在矩阵代数中不可逆当且仅当 $\det(\lambda I-A)=0$。这将 `def.banach-algebra-spectrum` 的谱集合识别为特

> 续见 proofs/imp.matrix-spectrum-comparison.2.md
