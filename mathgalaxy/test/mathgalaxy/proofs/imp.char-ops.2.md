# 在直和基、张量积基和对偶基中求迹
`imp.char-ops` · 推出 · strong 边 · 根 `../`

`prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `def.direct-sum-representation` 表示的直和 + `def.dual-representation` 对偶表示 + `prop.tensor-representation-construction` 张量积表示的良定义与函子性 + `def.group-character` 群特征标 + `def.trace` 迹 + `def.transpose` 转置 → `prop.character-operations` 特征标的运算

由张量积表示的良定义与函子性，每个群元素的作用算子由其在纯张量上的对角作用唯一确定。在张量积基 $e_i\otimes f_k$ 下，$g$ 把这个基向量送到 $\sum_{j,l}a_{ji}b_{lk}\,e_j\otimes f_l$。所以迹为 $\sum_{i,k}a_{ii}b_{kk}=\operatorname{tr}(A)\operatorname{tr}(B)$。

> 续见 proofs/imp.char-ops.3.md
