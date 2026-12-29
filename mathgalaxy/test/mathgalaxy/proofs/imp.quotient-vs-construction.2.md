# 将商模构造应用于域上的模
`imp.quotient-vs-construction` · 推出 · strong 边 · 根 `../`

`prop.quotient-module-construction` 商模的运算与自然投影 + `def.quotient-vs` 商空间 + `def.vector-space` 向量空间 + `def.subspace` 子空间 + `def.linear-map` 线性映射 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `prop.quotient-vs-construction` 商空间运算与自然投影

域 $K$ 上的向量空间正是左 $K$-模，子空间 $U$ 对加法及标量乘法封闭，由 `prop.vector-scalar-laws`，乘以 $-1$ 就是取负，故 $U$ 也对取负封闭，是子模。由 `prop.quotient-module-construction`，陪集上的两种运算良定义，所得模即商空间 $V/U$。商模投影保持加法和数乘，即为线性映射，且它满射、核为 $U$。

> 按差属于子空间定义的等价关系以陪集为等价类。商空间运算良定义，自然投影是满线性映射，核恰为被商去的子空间。
