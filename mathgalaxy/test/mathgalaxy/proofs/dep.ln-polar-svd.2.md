# 从奇异值分解直接读出两个伸缩因子
`dep.ln-polar-svd` · 推出 · strong 边 · 根 `../`

`thm.svd` 奇异值分解 + `prop.positive-square-root` 半正定平方根的存在与唯一性 → `thm.polar-decomposition` 极分解

方阵时把 $J$ 换成单位阵即可得酉延拓。任意酉延拓分解的半正定因子平方必分别为 $A^{\dagger}A$ 和 $AA^{\dagger}$，所以两侧因子唯一。满秩时所有列像都已确定。秩不足时可把补入的一项 $1$ 换成 $-1$，故延拓不唯一。
