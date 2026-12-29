# 拉回标准体积形式并换元
`imp.derived-det-volume` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.integral-form` 形式的积分 + `def.volume-density` 体积密度 + `prop.det-invertible` 行列式非零与可逆性 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.determinant-volume` 行列式与体积缩放

**第一步：$A^{\ast}\omega=\det(A)\,\omega$。** $(A^{\ast}\omega)(u_1,\ldots,u_n)=\omega(Au_1,\ldots,Au_n)$ 是 $\mathbb{R}^{n}$ 上的交错 $n$ 重线性型。由 `thm.det-exists-unique`，这样的型全体是一维的，由在 $(e_1,\ldots,e_n)$ 上的取值确定，而 $\omega(e_1,\ldots,e_n)=1$，所以
$$\omega(Au_1,\ldots,Au_n)=\det(A)\,\omega(u_1,\ldots,u_n).$$

> 续见 proofs/imp.derived-det-volume.3.md
