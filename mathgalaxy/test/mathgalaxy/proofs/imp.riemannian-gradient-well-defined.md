# 用度量矩阵解出梯度的坐标分量
`imp.riemannian-gradient-well-defined` · 推出 · strong 边 · 根 `../`

`def.riemannian-gradient` 黎曼梯度 + `def.riemannian-metric` Riemann 度量 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.det-invertible` 行列式非零与可逆性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.vector-field` 向量场 → `prop.riemannian-gradient-well-defined` 黎曼梯度的存在唯一性与光滑性

零维时每个切空间只有零向量，取零向量场即可。设 $n\ge1$。在一张坐标卡上写 $G=(g_{ij})$，以 $a=(a^i)$ 表示待求向量的分量列。把坐标基向量逐个代入黎曼梯度的定义，利用 $G$ 的对称性，得到

$$Ga=(\partial_1 f,\ldots,\partial_n f)^{\mathsf T}.$$

反过来，由线性性，解此方程就满足对任意切向量的要求。因黎曼度量正定，$Ga=0$ 时 $a^{\mathsf T}Ga=0$，从而 $a=0$。由方阵可逆的秩与核判据，$G$ 可逆。左乘 $G^{-1}$ 得唯一解 $a^i=\sum_j g^{ij}\partial_j f$。

> 续见 proofs/imp.riemannian-gradient-well-defined.2.md
