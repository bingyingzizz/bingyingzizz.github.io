# 扩大基域后极小多项式变成原多项式的因子
`imp.mg4h1-normal-upstairs` · 推出 · strong 边 · 根 `../`

`lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.normal-extension` 正规扩张 + `def.irreducible-poly` 不可约多项式 → `cor.normal-upstairs` 正规扩张扩大基域仍正规

任取 $a\in K$。它在 $F$ 上代数，故在 $E$ 上也代数。记它在 $F$ 和 $E$ 上的极小多项式分别为 $m_{a,F}$ 和 $m_{a,E}$。由极小多项式基变换引理， $m_{a,E}\mid m_{a,F}$。由代数元的求值核判据，$m_{a,F}$ 在 $F$ 上不可约，又有根 $a\in K$，故由正规性，它在 $K$ 上分裂。由多项式唯一分解，它的每个非常数因子在 $K$ 上也分解为一次因子的乘积。因此 $m_{a,E}$ 在 $K$ 上分裂。

> 续见 proofs/imp.mg4h1-normal-upstairs.2.md
