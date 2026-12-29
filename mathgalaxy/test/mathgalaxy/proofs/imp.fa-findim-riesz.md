# 用实坐标将闭性、有界性和紧性同时转移到欧氏空间
`imp.fa-findim-riesz` · 推出 · strong 边 · 根 `../`

`thm.norm-equiv-finite-dim` 有限维范数等价 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.homeomorphism` 同胚 → `prop.finite-dimensional-heine-borel` 有限维赋范空间的紧集判据

零维时只有空集和单点集，结论直接成立。否则把 $E$ 看成实向量空间。若原来有复基 $e_1,\ldots,e_n$，则 $e_1,ie_1,\ldots,e_n,ie_n$ 是一组实基。

记实维数为 $m$，用一组实基定义坐标同构 $T:E\to\mathbb R^m$。把欧氏范数拉回得到另一个范数。由 `thm.norm-equiv-finite-dim`，存在常数 $a,b>0$ 使
$$a\|x\|\le\|Tx\|_2\le b\|x\|.$$
所以 $K$ 有界当且仅当 $T(K)$ 有界。将估计用于 $x-y$，可知 $T$ 及其逆都连续。因此 $T$ 是 `def.homeomorphism`，闭集相互对应，开覆盖及其有限子覆盖也相互对应。对 $T(K)$ 应用 `cor.heine-borel` 即得结论。

> 复坐标要分成实部、虚部，才能直接使用实欧氏空间中的紧集判据。
