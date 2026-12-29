# 逐列展开拉回的坐标泛函
`imp.dual-map-transpose` · 推出 · strong 边 · 根 `../`

`prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `prop.dual-map-laws` 对偶映射的线性与反变性 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 → `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵

设两组基分别由 $v_j$ 和 $w_i$ 组成。按矩阵表示，$Tv_j=\sum_i A_{ij}w_i$。由对偶映射的线性和对偶基展开，$T^{\ast}w_i^{\ast}=\sum_j w_i^{\ast}(Tv_j)v_j^{\ast}=\sum_j A_{ij}v_j^{\ast}$。因此对偶映射矩阵的第 $i$ 列正是原矩阵第 $i$ 行转写成的列，复数域上同样不取共轭。

> 正维有限维空间之间的线性映射取对偶后，在相应对偶基下的矩阵是原矩阵的转置。
