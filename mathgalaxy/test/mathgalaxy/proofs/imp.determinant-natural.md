# 逐项施行环同态，比较 Leibniz 展开
`imp.determinant-natural` · 推出 · strong 边 · 根 `../`

`prop.determinant-finite-free-top-exterior` 顶外幂给出的行列式 → `ex.determinant-natural` 行列式的自然性

给定保幺环同态 $u:A\to B$。逐项施行 $u$ 保持矩阵乘法和单位矩阵，因而把一对互逆矩阵送到一对互逆矩阵。同理 $u$ 把可逆元送到可逆元。这两种操作都与恒等映射及复合相容，确实给出群值函子。

由 `prop.determinant-finite-free-top-exterior`，行列式保乘法，单位矩阵的行列式为 $1$。于是 $\det_A(M)\det_A(M^{-1})=1$，每个分量都是群同态。对 $M=(m_{ij})$，由保幺性 $u$ 保持整数系数，从而
$$u(\det_A M)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_i u(m_{i,\sigma(i)})=\det_B((u(m_{ij}))).$$
这正是沿 $u$ 的自然性方块。
