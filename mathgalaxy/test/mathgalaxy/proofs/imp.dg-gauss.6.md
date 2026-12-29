# 结构方程拆出 $k=3$ 项 $\implies$ Gauss 方程
`imp.dg-gauss` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `lem.second-form-symmetric` 第二基本形式对称 + `prop.connection-antisymmetric` 联络形式反对称 + `def.weingarten-map` Weingarten 变换 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `thm.gauss-equation` Gauss 方程

本形式的定义及 $\partial_i\langle r_j,n\rangle=0$，交换混合偏导得到 $h_{ij}=h_{ji}=\langle\partial_i r_j,n\rangle=-\langle r_j,\partial_i n\rangle$，而 $\langle \partial_i n,n\rangle=0$。由形算子的定义 $\partial_i n=-W(r_i)$，其基下的展开由 $II(r_i,r_q)=\langle W(r_i),r_q\rangle$ 及逆度量确定。故


> 续见 proofs/imp.dg-gauss.7.md
