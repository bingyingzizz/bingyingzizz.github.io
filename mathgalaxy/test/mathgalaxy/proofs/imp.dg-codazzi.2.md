# 结构方程拆出混合分量 $\implies$ Codazzi–Mainardi 方程
`imp.dg-codazzi` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `prop.connection-antisymmetric` 联络形式反对称 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.weingarten-map` Weingarten 变换 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 → `thm.codazzi-mainardi` Codazzi–Mainardi 方程

**为什么等价于 $\nabla II$ 对称。** 在参数基 $r_i=\partial_i r$ 中记 $g_{ij}=\langle r_i,r_j\rangle$、$h_{jk}=II(r_j,r_k)$。由第一基本形式及混合偏导相等，
$$2\langle\partial_i r_j,r_k\rangle=\partial_i g_{jk}+\partial_j g_{ik}-\partial_k g_{ij}.$$
升指标即得到 `def.christoffel-symbol` 所定义的坐标联络系数，且 $\Gamma^l_{ij}=\Gamma^l_{ji}$。由第二基本形式的定义，对 $\langle r_j,n\rangle=0$ 及 

> 续见 proofs/imp.dg-codazzi.3.md
