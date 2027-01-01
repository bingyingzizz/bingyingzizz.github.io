# 在参数基下写出主方向的特征方程
`imp.dg-curvlines` · 推出 · strong 边 · 根 `../`

`prop.weingarten-self-adjoint` 形算子的自伴性 + `def.principal-curvature` 主曲率 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `prop.surface-curvature-coordinates` 主曲率的坐标计算 → `prop.curvature-lines` 曲率线网

反过来，若两条坐标方向都是主方向，记对应的主曲率为 $k_u,k_v$。由 $W$ 自伴，
$$k_uF=\langle W(r_u),r_v\rangle=M=\langle r_u,W(r_v)\rangle=k_vF.$$
若 $k_u=k_v=k$，因 $r_u,r_v$ 线性无关并张成切平面，$W=k\,\mathrm{id}$，该点为脐点。故在非脐点 $k_u\ne k_v$，由 $(k_u-k_v)F=0$ 得 $F=0$，继而 $M=k_uF=0$。
