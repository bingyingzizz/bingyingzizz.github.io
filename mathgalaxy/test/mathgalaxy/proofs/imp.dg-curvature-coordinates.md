# 比较两基本形式的矩阵，展开特征方程
`imp.dg-curvature-coordinates` · 推出 · strong 边 · 根 `../`

`prop.first-form-coordinates` 第一基本形式的坐标表示 + `prop.second-form-coordinates` 第二基本形式的坐标表示 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `thm.spectral-theorem` 谱定理（实对称） + `def.principal-curvature` 主曲率 + `def.mean-curvature` 平均曲率 → `prop.surface-curvature-coordinates` 主曲率的坐标计算

设 $A$ 是 $W$ 在参数基下的矩阵。由自伴性，$II(v,w)=I(v,Ww)$，故 $h=gA$。因 $g$ 正定可逆，$A=g^{-1}h$。由谱定理，存在正交单位主方向基，故特征根实且迹与行列式分别为两根之和与积。再算
$$\det(h-tg)=\det g\det(A-tI_2)=(EG-F^2)t^2-(EN-2FM+GL)t+LN-M^2.$$
比较系数即得两式。法向反转时 $W=-\mathrm dn$ 变号，故两根同时取负后需交换次序。
