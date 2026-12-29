# 在参数基下写出主方向的特征方程
`imp.dg-curvlines` · 推出 · strong 边 · 根 `../`

`prop.weingarten-self-adjoint` 形算子的自伴性 + `def.principal-curvature` 主曲率 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `prop.surface-curvature-coordinates` 主曲率的坐标计算 → `prop.curvature-lines` 曲率线网

设 $g,h$ 是两基本形式在基 $r_u,r_v$ 下的矩阵。由 `prop.surface-curvature-coordinates`，形算子的矩阵为 $g^{-1}h$。对非零列向量 $a=(\dot u,\dot v)^{\mathsf T}$，曲线切向量沿主方向当且仅当存在 $k$ 使 $ha=kga$。因 $g$ 正定，$ga\ne0$，所以存在这样的 $k$ 当且仅当 $ga$ 与 $ha$ 共线。将行列式展开，
$$0=\det(ga,ha)=(E\dot u+F\dot v)(M\dot u+N\dot v)
 -(F\dot u+G\dot v)(L\dot u+M\dot v),$$
即得曲率线的微分方程。

若 $F=M=0$，则 $g^{-1}h$ 为对角矩阵，对角元为 $L/E,N/G$。这两个坐标方向都是主方向。

> 续见 proofs/imp.dg-curvlines.2.md
