# 结构方程拆出混合分量 $\implies$ Codazzi–Mainardi 方程
`imp.dg-codazzi` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `prop.connection-antisymmetric` 联络形式反对称 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.weingarten-map` Weingarten 变换 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 → `thm.codazzi-mainardi` Codazzi–Mainardi 方程

$\langle n,n\rangle=1$ 求导，并由混合偏导相等得 $h_{ij}=h_{ji}=\langle\partial_i r_j,n\rangle$。又由 Weingarten 变换的定义 $\partial_i n=-W(r_i)$，其切向展开的系数由第二基本形式和逆度量给出。因此得到
$$\partial_i r_j=\sum_l\Gamma^l_{ij}r_l+h_{ij}n,\qquad \partial_i n=-\sum_{l,q}g^{lq}h_{iq}r_l.$$
这里 $g,n\in C^2$ 且 $h,\Gamma\in C^1$，因此在 $C^3$ 参数化下可以再求一次导数。以上在欧氏开参数域直接计算，不需要额外的光滑性。取 

> 续见 proofs/imp.dg-codazzi.4.md
