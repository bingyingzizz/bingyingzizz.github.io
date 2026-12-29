# 沿第三列展开行列式，其余各条由此推出
`imp.cross-product-laws` · 推出 · strong 边 · 根 `../`

`def.cross-product` 叉积 + `prop.det-laplace` Laplace 展开 + `thm.det-multiplicative` 行列式的乘性 + `thm.lagrange-identity` Lagrange 恒等式 + `prop.gram-determinant` Gram 行列式与正交化 + `def.orthogonality` 正交 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `prop.cross-product-laws` 叉积的运算律

**行列式刻画。** 由 `prop.det-laplace` 沿第三列展开，
$$\det(u,v,w)=(u_2v_3-u_3v_2)w_1+(u_3v_1-u_1v_3)w_2+(u_1v_2-u_2v_1)w_3=\langle u\times v,w\rangle.$$
若向量 $z$ 也满足 $\langle z,w\rangle=\det(u,v,w)$ 对一切 $w$ 成立，则 $z-u\times v$ 与每个向量正交，特别与自身正交，故为零。

**线性、反称与正交。** 坐标公式的每一项对 $u$、对 $v$ 都是线性的，交换 $u,v$ 时每一项变号。又 $\det(u,v,u)=\det(u,v,v)=0$，因为有两列相同，故 $u\times v$ 与 $u,v$ 正交。

> 续见 proofs/imp.cross-product-laws.2.md
