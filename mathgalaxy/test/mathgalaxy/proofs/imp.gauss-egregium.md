# Gauss 方程 + 结构方程 $\implies$ Gauss 曲率只依赖第一基本形式
`imp.gauss-egregium` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `prop.pullback-forms` 拉回（开集间） + `lem.adapted-frame` 适配标架的余标架展开 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `thm.theorema-egregium` 绝妙定理

**由度量确定联络形式。** 对坐标标架按第一基本形式作 `thm.gram-schmidt` 正交化，补上单位法向得到适配标架。由 `lem.adapted-frame`，切向分量给出对偶余标架 $\omega^1,\omega^2$。由 `thm.structure-equations` 和 `prop.connection-antisymmetric`，沿曲面有
$$\mathrm d\omega^1=\omega^2\wedge\omega^1_{\ 2},\qquad
\mathrm d\omega^2=-\omega^1\wedge\omega^1_{\ 2}.$$
若 $\omega^1_{\ 2}=a\omega^1+b\omega^2$，两个右端分别为 $-a\omega^1\wedge\omega^2$ 与 $-b\omega^1\wedge\omega^2$。面积形式不为零，因

> 续见 proofs/imp.gauss-egregium.2.md
