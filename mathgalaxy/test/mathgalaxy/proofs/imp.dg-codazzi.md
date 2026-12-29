# 结构方程拆出混合分量 $\implies$ Codazzi–Mainardi 方程
`imp.dg-codazzi` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `prop.connection-antisymmetric` 联络形式反对称 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.weingarten-map` Weingarten 变换 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 → `thm.codazzi-mainardi` Codazzi–Mainardi 方程

**结构形式。** 第二结构方程取 $j = 3$：

$$\mathrm{d}\omega^{i}_{\ 3} = \sum_{k=1}^{3}\omega^{k}_{\ 3}\wedge\omega^{i}_{\ k} = \omega^{1}_{\ 3}\wedge\omega^{i}_{\ 1}+\omega^{2}_{\ 3}\wedge\omega^{i}_{\ 2},$$

最后一步丢掉 $k = 3$（$\omega^{3}_{\ 3} = 0$）。

> 续见 proofs/imp.dg-codazzi.2.md
