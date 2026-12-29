# 无挠性排除结构定理中的全部循环商
`imp.pid-fg-torsionfree-free` · 推出 · strong 边 · 根 `../`

`thm.pid-fg-module-structure` PID 上有限生成模的结构 + `def.torsion-free-module` 无挠模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 → `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由

由有限生成模的结构定理，有 $r,k\ge0$ 与非零非单位 $d_1,\ldots,d_k$，使
$$M\cong R^r\oplus R/(d_1)\oplus\cdots\oplus R/(d_k).$$
若 $k\ge1$，则 $R/(d_1)$ 中 $1$ 的陪集非零，因为 $d_1$ 不是单位。它又被非零元 $d_1$ 消去。沿同构送回 $M$，便得到一个非零挠元，与假设矛盾。

所以 $k=0$，$M\cong R^r$。由标准自由模的坐标与泛性质，标准基在这个同构下对应 $M$ 的一组 $r$ 元基。当 $r=0$ 时，$M$ 是零模，取空基。

> 所证结论：主理想整环上的每个有限生成无挠模都是自由模，并且有一组有限基。
