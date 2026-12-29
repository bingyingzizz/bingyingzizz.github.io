# 拉回标准体积形式并换元
`imp.derived-det-volume` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.integral-form` 形式的积分 + `def.volume-density` 体积密度 + `prop.det-invertible` 行列式非零与可逆性 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.determinant-volume` 行列式与体积缩放

由换元公式可将实矩阵的行列式 $\det$ 的绝对值 $|\det A|$ 读成体积缩放因子。

取 $U\subseteq\mathbb{R}^{n}$ 为有界开集，$A$ 为可逆线性映射（看成 $\mathbb{R}^{n}$ 到自身的微分同胚），$\omega=\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{n}$。

> 续见 proofs/imp.derived-det-volume.2.md
