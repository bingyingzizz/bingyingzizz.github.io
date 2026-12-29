# $\mathrm{d}\omega^{3} = 0$ $\implies$ 第二基本形式的系数对称
`imp.dg-hsym` · 推出 · strong 边 · 根 `../`

`lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `def.second-fundamental-form` 第二基本形式 → `lem.second-form-symmetric` 第二基本形式对称

由 `lem.adapted-frame`，$\omega^{i}_{\ 3}$ 是参数域上的一次形式，可用基 $\omega^{1},\omega^{2}$ 展开为 $\omega^{i}_{\ 3} = \sum_{j}c_{ij}\omega^{j}$（$i, j = 1,2$）。

第一结构方程取 $i=3$（$\omega^{3}=0$）：$0=\mathrm{d}\omega^{3} = \omega^{1}\wedge\omega^{3}_{\ 1}+\omega^{2}\wedge\omega^{3}_{\ 2}$；由 `prop.connection-antisymmetric`，$\omega^{3}_{\ i} = -\omega^{i}_{\ 3} = -\sum_{j}c_{ij}\omega^{j}$。代入：

> 续见 proofs/imp.dg-hsym.2.md
