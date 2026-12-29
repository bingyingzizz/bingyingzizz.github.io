# 把两个输入分别按基展开
`imp.form-coordinates` · 推出 · strong 边 · 根 `../`

`def.matrix-of-bilinear-form` 双线性型的矩阵 + `prop.alternating-sign` 交错性与置换变号 → `prop.form-coordinates` 双线性型的坐标与合同换基

由双线性，$\beta(x,y)=\sum_{i,j}X_iY_j\beta(e_i,e_j)$，即所述矩阵乘积。新基的第 $i$ 个向量在旧基中的坐标是 $P$ 的第 $i$ 列。把两列代入，得到新矩阵的第 $(i,j)$ 项正是 $(P^{\mathsf T}AP)_{ij}$。反过来每个可逆矩阵都给出一组新基。

右乘 $P$ 不改变像，左乘 $P^{\mathsf T}$ 把像同构地送到新像，所以秩不变。对称性和交错性由型在所有输入上的取值决定，与基无关。交错型在相同基向量上取零，由交错性与置换变号又有 $a_{ji}=-a_{ij}$。反之若两项条件成立，$X^{\mathsf T}AX$ 的对角项为零，非对角项两两抵消，在特征二时也成立。
