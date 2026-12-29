# 逐项区分同一行展开与错位展开
`imp.adjugate-identity` · 推出 · strong 边 · 根 `../`

`prop.det-laplace` Laplace 展开 + `def.adjugate-matrix` 古典伴随矩阵 → `prop.adjugate-identity` 古典伴随矩阵恒等式

第一个乘积的 $(i,k)$ 项是 $\sum_j a_{ij}C_{kj}$。若 $i=k$，由 Laplace 展开得到 $\det A$。若 $i\ne k$，这是把第 $k$ 行换为第 $i$ 行后按第 $k$ 行展开，因为删去第 $k$ 行所得余子式没有变化。两行相同，行列式为零。第二个乘积的 $(i,k)$ 项是 $\sum_j C_{ji}a_{jk}$，改按列展开，同样得到对角元为 $\det A$、其余元为零。若行列式是可逆元，则乘以其乘法逆元即得双侧逆；含幺交换环上的恒等式本身没有除法步骤。
