# 把泛函依次与给定映射复合
`imp.dual-map-laws` · 推出 · strong 边 · 根 `../`

`def.dual-map` 对偶映射 + `prop.linear-hom-operations` 线性映射的运算 → `prop.dual-map-laws` 对偶映射的线性与反变性

按对偶映射的定义，取对偶就是把泛函与给定映射复合。由 `prop.linear-hom-operations`，线性泛函与线性映射的复合仍是线性泛函。对泛函 $\varphi,\psi$ 和标量 $a,b$，$(a\varphi+b\psi)\circ T=a(\varphi\circ T)+b(\psi\circ T)$。给定 $Z$ 上的泛函 $\lambda$，有 $\lambda\circ(S\circ T)=(\lambda\circ S)\circ T$，所以取对偶后复合次序反转。与恒等映射复合保持泛函本身。

> 对偶映射是线性映射，取对偶保持恒等映射并反转复合次序。
