# 结构方程拆出 $k=3$ 项 $\implies$ Gauss 方程
`imp.dg-gauss` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `lem.second-form-symmetric` 第二基本形式对称 + `prop.connection-antisymmetric` 联络形式反对称 + `def.weingarten-map` Weingarten 变换 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `thm.gauss-equation` Gauss 方程

$\omega^{1}_{\ 3}\wedge\omega^{2}_{\ 3} = (c_{11}c_{22}-c_{12}^{2})\,\omega^{1}\wedge\omega^{2}.$

所以相对于面积形式的系数为 $\det(c_{ij})$。

又 $h = -c$，而 $\det(-c) = \det c$（$2\times2$），故此系数也等于 $\det(h_{ij})$。

> 续见 proofs/imp.dg-gauss.4.md
