# 转置把行空间的维数变成对偶映射的秩
`imp.rank-row-col` · 推出 · strong 边 · 根 `../`

`def.column-space` 列空间 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `prop.dual-rank` 对偶映射的像与秩 + `def.row-space` 行空间 → `thm.rank-row-col` 行秩 = 列秩

令 $T:K^n\to K^m$，$T(x)=Ax$。列向量是标准基的像，张成 $\operatorname{im}T$，故列秩为 $\operatorname{rank}T$。行秩等于 $A^{\mathsf T}$ 的列秩。由对偶映射的矩阵公式，$A^{\mathsf T}$ 是 $T^{\ast}$ 在对偶基下的矩阵，故行秩为 $\operatorname{rank}T^{\ast}$。由对偶映射的秩公式，两者相等。

> 这条证明把「行秩 = 列秩」化归成对偶那一段的零化子维数公式 —— 也就是说：**转置不改变秩**，而那是零化子与秩-零化度的共同推论。
