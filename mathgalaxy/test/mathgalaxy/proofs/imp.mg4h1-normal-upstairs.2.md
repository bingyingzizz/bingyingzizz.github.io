# 扩大基域后极小多项式变成原多项式的因子
`imp.mg4h1-normal-upstairs` · 推出 · strong 边 · 根 `../`

`lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.normal-extension` 正规扩张 + `def.irreducible-poly` 不可约多项式 → `cor.normal-upstairs` 正规扩张扩大基域仍正规

若 $E$ 上的不可约多项式 $q$ 在 $K$ 中有根 $a$，再由求值核判据，$m_{a,E}\mid q$，而 $q$ 不可约，故两者只差一个非零常数倍。于是 $q$ 在 $K$ 上分裂，即 $K/E$ 正规。

> 结论：若 $K/F$ 正规且 $F\subseteq E\subseteq K$，则 $K/E$ 正规，扩张次数可以无限。
