# 在正交化得到的基中读出上三角坐标矩阵
`imp.gram-determinant` · 推出 · strong 边 · 根 `../`

`thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.gram-coordinates` 内积的坐标与 Gram 矩阵换基 + `thm.det-multiplicative` 行列式的乘性 + `prop.det-invertible` 行列式非零与可逆性 + `prop.det-laplace` Laplace 展开 → `prop.gram-determinant` Gram 行列式与正交化

若 $\sum_j c_jv_j=0$ 且 $c\ne0$，对每个 $v_i$ 取内积得 $Gc=0$，列相关，由行列式非零判据知行列式为零。

若向量组线性无关，对其作 Gram–Schmidt 正交化。设所得标准正交基为 $e_j=w_j/\|w_j\|$。在向量组的张成空间中，每个 $v_j$ 是前 $j-1$ 个方向的分量加上 $w_j$，故坐标矩阵 $R$ 上三角，对角元为 $\|w_j\|>0$。由 Gram 矩阵换基公式，$G=R^{\dagger}R$。用行列式的乘性，对三角矩阵沿只有一个可能非零项的首行或首列反复作 Laplace 展开，得到对角元之积。两个因子的对角元都是同一组正实数，得 $\det G=(\prod_j\|w_j\|)^2>0$。
