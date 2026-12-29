# 用有限域乘法群的生成元生成整个域
`imp.finite-field-extension-simple` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `thm.finite-multiplicative-subgroup-cyclic` 域的乘法群的有限子群是循环群 → `cor.finite-field-extension-simple` 有限域的有限扩张是单扩张

$E$ 是有限域 $F$ 上的有限维向量空间，由坐标同构，每个元素由有限个取值于 $F$ 的坐标唯一确定，故 $E$ 有限。由 `thm.finite-multiplicative-subgroup-cyclic`，非零元乘法群 $E^{\times}$ 是循环群，取生成元 $\gamma$。这也包括 $E=\mathbb F_2$ 时的平凡乘法群，此时可取 $\gamma=1$。子域 $F(\gamma)$ 含 $0$ 与 $\gamma$ 的所有幂，故 $F(\gamma)=E$。∎
