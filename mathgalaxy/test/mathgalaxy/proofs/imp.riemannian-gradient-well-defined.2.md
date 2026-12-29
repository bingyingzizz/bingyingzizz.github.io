# 用度量矩阵解出梯度的坐标分量
`imp.riemannian-gradient-well-defined` · 推出 · strong 边 · 根 `../`

`def.riemannian-gradient` 黎曼梯度 + `def.riemannian-metric` Riemann 度量 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.det-invertible` 行列式非零与可逆性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.vector-field` 向量场 → `prop.riemannian-gradient-well-defined` 黎曼梯度的存在唯一性与光滑性

由行列式非零与可逆性的等价性，$\det G\ne0$。古典伴随矩阵恒等式给出 $G^{-1}=\operatorname{adj}(G)/\det G$。分子各项与分母都是光滑函数 $g_{ij}$ 的多项式，因此逆矩阵各项光滑。边界卡内的偏导数可由光滑延拓计算，故分量 $a^i$ 也光滑到边界。

重叠区内两张卡给出的向量都满足同一个与坐标无关的等式，逐点唯一性使它们相等。于是局部解拼成唯一的光滑向量场。
