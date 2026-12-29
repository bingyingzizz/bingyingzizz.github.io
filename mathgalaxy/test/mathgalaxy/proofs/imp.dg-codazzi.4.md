# 结构方程拆出混合分量 $\implies$ Codazzi–Mainardi 方程
`imp.dg-codazzi` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `prop.connection-antisymmetric` 联络形式反对称 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.weingarten-map` Weingarten 变换 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 → `thm.codazzi-mainardi` Codazzi–Mainardi 方程

$\partial_i\partial_j r_k-\partial_j\partial_i r_k=0$ 的法向分量，得到
$$\partial_i h_{jk}-\partial_j h_{ik}+\sum_l(\Gamma^l_{jk}h_{il}-\Gamma^l_{ik}h_{jl})=0.$$
在差 $\nabla_i h_{jk}-\nabla_j h_{ik}$ 中，含 $\Gamma^l_{ij}$ 的两项因其对称性相消，余项恰为上式左端。故坐标协变导数的前两个指标对称；由多线性，这就是无指标形式。对应的环境曲率混合分量按 `def.curvature-tensor` 的约定写成 $\langle\bar R(e_j,e_k)n,e_i\rangle$（$\bar R$ 为环

> 续见 proofs/imp.dg-codazzi.5.md
