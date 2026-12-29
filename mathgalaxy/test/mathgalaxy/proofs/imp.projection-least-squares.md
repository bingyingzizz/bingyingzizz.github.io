# 一般最小二乘判据与正定 Gram 矩阵
`imp.projection-least-squares` · 推出 · strong 边 · 根 `../`

`prop.least-squares-general` 最小二乘 + `def.rank` 秩 + `prop.gram-positive` Gram 矩阵的正定性与线性无关 + `prop.gram-coordinates` 内积的坐标与 Gram 矩阵换基 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `thm.least-squares` 列满秩最小二乘

由 `prop.least-squares-general`，最小二乘解总存在，拟合向量是 $b$ 到列空间的正交投影，且所有解满足法方程。列满秩时列线性无关，故 $\ker A=0$，这使同一拟合向量的系数唯一。

由 `prop.gram-coordinates`，标准正交坐标下各列的 Gram 矩阵为 $A^{\dagger}A$。由 `prop.gram-positive`，列线性无关使其正定。若 $A^{\dagger}Ax=0$，则 $x^{\dagger}A^{\dagger}Ax=0$，故 $x=0$。由 `prop.matrix-invertibility`，该方阵可逆，左乘逆矩阵得到唯一解 $x_0=(A^{\dagger}A)^{-1}A^{\dagger}b$。
