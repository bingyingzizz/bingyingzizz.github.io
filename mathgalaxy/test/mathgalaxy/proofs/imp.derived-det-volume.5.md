# 拉回标准体积形式并换元
`imp.derived-det-volume` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.integral-form` 形式的积分 + `def.volume-density` 体积密度 + `prop.det-invertible` 行列式非零与可逆性 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.determinant-volume` 行列式与体积缩放

落在真线性子空间内。取一个包含它的超平面，沿某个法向分量非零的坐标方向切片，每条直线上至多一点，对示性函数用 Tonelli 定理知超平面零测。由于 Lebesgue 测度是 Borel Lebesgue 测度的完备化，超平面内的像集可测且零测。此时体积和行列式都为零。$\blacksquare$

> 换元公式说明线性变换对体积的缩放因子是 $|\det|$，这里用到的是行列式 $\det$ 的几何意义。
