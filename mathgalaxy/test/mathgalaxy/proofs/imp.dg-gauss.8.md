# 结构方程拆出 $k=3$ 项 $\implies$ Gauss 方程
`imp.dg-gauss` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `lem.second-form-symmetric` 第二基本形式对称 + `prop.connection-antisymmetric` 联络形式反对称 + `def.weingarten-map` Weingarten 变换 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `thm.gauss-equation` Gauss 方程

$0=R^m_{ijk}-\sum_q h_{jk}g^{mq}h_{iq}+\sum_q h_{ik}g^{mq}h_{jq}.$
与 $r_l$ 作内积，即 $R_{ijkl}=h_{jk}h_{il}-h_{ik}h_{jl}$。由多线性即得无指标形式。按 `def.gauss-curvature` 的定义取 $(e_1,e_2,e_2,e_1)$，内蕴曲率就是正交基下的第二基本形式行列式，也等于前面结构方程的系数。
