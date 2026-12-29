# 沿第三列展开行列式，其余各条由此推出
`imp.cross-product-laws` · 推出 · strong 边 · 根 `../`

`def.cross-product` 叉积 + `prop.det-laplace` Laplace 展开 + `thm.det-multiplicative` 行列式的乘性 + `thm.lagrange-identity` Lagrange 恒等式 + `prop.gram-determinant` Gram 行列式与正交化 + `def.orthogonality` 正交 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `prop.cross-product-laws` 叉积的运算律

**模长。** 坐标平方和是三个二阶子式的平方和，由 `thm.lagrange-identity` 等于 $\|u\|^2\|v\|^2-\langle u,v\rangle^2$。它是 $u,v$ 的 Gram 矩阵的行列式，由 `prop.gram-determinant`，恰在 $u,v$ 线性相关时为零。

> 续见 proofs/imp.cross-product-laws.3.md
