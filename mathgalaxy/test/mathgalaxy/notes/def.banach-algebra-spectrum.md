# Banach 代数的谱　`def.banach-algebra-spectrum`　·　说明
根 `../`

谱依赖所在代数。对无限维复 Banach 空间上的有界算子，谱不一定只由特征值组成；单射不保证在算子代数中可逆。例如 $\ell^2(\mathbb N)$ 上的右移算子将 $(x_1,x_2,\ldots)$ 送到 $(0,x_1,x_2,\ldots)$，保持范数，它单射但不满射，因此 $0$ 在谱中却不是特征值。谱的非空性和紧性见 `thm.banach-spectrum-compact`。
