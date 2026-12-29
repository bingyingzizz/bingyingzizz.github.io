# 按换入右端项的那一列展开
`imp.cramer` · 推出 · strong 边 · 根 `../`

`prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.det-laplace` Laplace 展开 → `thm.cramer` Cramer 法则

由于 $\det A$ 非零，由古典伴随矩阵恒等式，$A$ 可逆，故唯一解是 $x=A^{-1}b$。其第 $j$ 个分量为
$$x_j=\frac{\sum_i C_{ij}b_i}{\det A}.$$
把第 $j$ 列换成 $b$ 不改变该列各位置的代数余子式，因为计算时要删去这一列。由 Laplace 展开，分子就是 $\det A_j$。
