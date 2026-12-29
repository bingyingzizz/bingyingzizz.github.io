# Lagrange 恒等式：面积平方的坐标展开
`imp.lagrange-identity-proof` · 推出 · strong 边 · 根 `../`

`prop.gram-coordinates` 内积的坐标与 Gram 矩阵换基 + `def.determinant` 行列式 → `thm.lagrange-identity` Lagrange 恒等式

由实内积的对称性，展开 $u,w$ 的二阶 Gram 行列式即得 $\|u\|^2\|w\|^2-\langle u,w\rangle^2$。由 Gram 矩阵的坐标公式，在题设的正交归一基下，$\langle u,w\rangle=\sum_i u_iw_i$，范数平方是坐标平方和。因此该差为

$$\sum_{i,j=1}^n(u_i^2w_j^2-u_iw_iu_jw_j)=\sum_{i<j}(u_i^2w_j^2+u_j^2w_i^2-2u_iw_iu_jw_j)=\sum_{i<j}(u_iw_j-u_jw_i)^2.$$

第一步去掉了为零的对角项，再配对 $(i,j)$ 与 $(j,i)$。此计算在两向量线性相关时也成立。
