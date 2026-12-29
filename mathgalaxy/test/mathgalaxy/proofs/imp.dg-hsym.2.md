# $\mathrm{d}\omega^{3} = 0$ $\implies$ 第二基本形式的系数对称
`imp.dg-hsym` · 推出 · strong 边 · 根 `../`

`lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `def.second-fundamental-form` 第二基本形式 → `lem.second-form-symmetric` 第二基本形式对称

$$0 = -\omega^{1}\wedge(c_{11}\omega^{1}+c_{12}\omega^{2})-\omega^{2}\wedge(c_{21}\omega^{1}+c_{22}\omega^{2}) = -(c_{12}-c_{21})\,\omega^{1}\wedge\omega^{2}.$$

$\omega^{1},\omega^{2}$ 在每点线性无关，故 $\omega^{1}\wedge\omega^{2}\ne 0$，于是 $c_{12} = c_{21}$。

> 续见 proofs/imp.dg-hsym.3.md
