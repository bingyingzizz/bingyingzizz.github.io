# 结构方程拆出 $k=3$ 项 $\implies$ Gauss 方程
`imp.dg-gauss` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `lem.second-form-symmetric` 第二基本形式对称 + `prop.connection-antisymmetric` 联络形式反对称 + `def.weingarten-map` Weingarten 变换 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `thm.gauss-equation` Gauss 方程

$\partial_i r_j=\sum_l\Gamma^l_{ij}r_l+h_{ij}n,\qquad \partial_i n=-\sum_{l,q}g^{lq}h_{iq}r_l.$
由于 $r\in C^3$，$g,n\in C^2$，$h,\Gamma\in C^1$，可以再求一次偏导，不需要假设光滑。这个投影计算直接给出参数域的 Levi-Civita 联络系数。对 $\partial_i\partial_j r_k-\partial_j\partial_i r_k=0$ 代入两式取切向分量，按 `def.curvature-tensor` 的指标约定得到


> 续见 proofs/imp.dg-gauss.8.md
