# 沿第三列展开行列式，其余各条由此推出
`imp.cross-product-laws` · 推出 · strong 边 · 根 `../`

`def.cross-product` 叉积 + `prop.det-laplace` Laplace 展开 + `thm.det-multiplicative` 行列式的乘性 + `thm.lagrange-identity` Lagrange 恒等式 + `prop.gram-determinant` Gram 行列式与正交化 + `def.orthogonality` 正交 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `prop.cross-product-laws` 叉积的运算律

**正交变换。** 由 `prop.unitary-matrix-criteria`，$R$ 保持内积。由 `thm.det-multiplicative`，对任意 $w$ 有
$$\langle (Ru)\times(Rv),Rw\rangle=\det(Ru,Rv,Rw)=(\det R)\det(u,v,w)=\langle(\det R)R(u\times v),Rw\rangle.$$
$R$ 可逆，$Rw$ 取遍 $\mathbb R^3$，由第一条中的唯一性论证得到所求等式。
