# 沿第三列展开行列式，其余各条由此推出
`imp.cross-product-laws` · 推出 · strong 边 · 根 `../`

`def.cross-product` 叉积 + `prop.det-laplace` Laplace 展开 + `thm.det-multiplicative` 行列式的乘性 + `thm.lagrange-identity` Lagrange 恒等式 + `prop.gram-determinant` Gram 行列式与正交化 + `def.orthogonality` 正交 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `prop.cross-product-laws` 叉积的运算律

**标准正交基。** 设 $u,v$ 是正交的单位向量。由前两条，$u\times v$ 是与 $u,v$ 正交的单位向量，且 $\det(u,v,u\times v)=\|u\times v\|^2=1$。由 `prop.orthonormal-coordinates`，三者线性无关，故为基。反过来，设标准正交基 $(u,v,w)$ 的行列式为一。$u\times v$ 与 $u,v$ 正交，按这组基展开得 $u\times v=\langle u\times v,w\rangle w=\det(u,v,w)\,w=w$。

> 续见 proofs/imp.cross-product-laws.4.md
