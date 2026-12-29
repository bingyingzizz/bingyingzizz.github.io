# $\mathrm{d}\omega^{3} = 0$ $\implies$ 第二基本形式的系数对称
`imp.dg-hsym` · 推出 · strong 边 · 根 `../`

`lem.adapted-frame` 适配标架的余标架展开 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `def.second-fundamental-form` 第二基本形式 → `lem.second-form-symmetric` 第二基本形式对称

**与第二基本形式比较。** 由 $\omega^3=0$ 和 $\omega^3_{\ 3}=0$，$\mathrm dr=\sum_{i\le2}\omega^ie_i$，$\mathrm dn=\mathrm de_3=\sum_{i\le2}\omega^i_{\ 3}e_i$。按 `def.second-fundamental-form`，对参数切向量 $\xi,\eta$ 有
$$II(\xi,\eta)=-\langle\mathrm dr(\xi),\mathrm dn(\eta)\rangle=-\sum_{i}\omega^i(\xi)\,\omega^i_{\ 3}(\eta)=\sum_{i,j}h_{ij}\,\omega^i(\xi)\,\omega^j(\eta).$$
因 $(h_{ij})$ 对称，右端就是 $\sum_{i,j}h_{ij}\omega^i\omega^j$，且关于 $\xi,\eta$ 对称。
