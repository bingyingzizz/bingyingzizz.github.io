# 在直和基、张量积基和对偶基中求迹
`imp.char-ops` · 推出 · strong 边 · 根 `../`

`prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.direct-sum-representation` 表示的直和 + `def.dual-representation` 对偶表示 + `prop.tensor-representation-construction` 张量积表示的良定义与函子性 + `def.group-character` 群特征标 + `def.trace` 迹 + `def.transpose` 转置 → `prop.character-operations` 特征标的运算

对偶表示在对偶基下的矩阵是 $\rho_V(g^{-1})^{\mathsf T}$。转置不改变对角线，故其迹为 $\chi_V(g^{-1})$。

> 设 $V,W$ 是任意群 $G$ 在域 $F$ 上的有限维表示。对每个 $g\in G$，
$$\begin{aligned}
\chi_{V\oplus W}(g)&=\chi_V(g)+\chi_W(g),\\
\chi_{V\otimes W}(g)&=\chi_V(g)\chi_W(g),\\
\chi_{V^*}(g)&=\chi_V(g^{-1}).
\end{aligned}$$
