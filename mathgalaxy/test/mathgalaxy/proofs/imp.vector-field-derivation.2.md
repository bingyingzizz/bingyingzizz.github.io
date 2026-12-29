# 用截断的坐标函数读出分量，再逐点应用点导子刻画
`imp.vector-field-derivation` · 推出 · strong 边 · 根 `../`

`def.vector-field` 向量场 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.smooth-map-local-composition` 光滑映射的局部判据与复合 → `prop.vector-field-derivation` 光滑向量场与导子

若分量光滑，则在每张卡上 $Xf=\sum_iX^i\,\partial_if$ 光滑，得第三条。反过来设第三条成立。给定 $p$ 和含 $p$ 的图卡 $(U,x)$，由 `thm.smooth-partition-unity` 取从属于开覆盖 $\{U,M\setminus\{p\}\}$ 的光滑单位分解，记 $\rho$ 为其中支集含于 $U$ 的函数。另一个函数的支集是不含 $p$ 的闭集，故 $\rho$ 在 $p$ 的某个邻域 $W\subseteq U$ 上恒为一。令 $h^i$ 在 $U$ 上等于 $\rho x^i$，在 $U$ 外为零，则 $h^i\in C^\infty(M)$。切向量对函数的作用只取决于函数在该点附近的值，所以在 $W$ 上 $Xh^i=X^i$。由

> 续见 proofs/imp.vector-field-derivation.3.md
