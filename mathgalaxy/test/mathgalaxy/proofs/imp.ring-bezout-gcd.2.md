# 比较理想的生成元与最大公因子
`imp.ring-bezout-gcd` · 推出 · strong 边 · 根 `../`

`def.bezout-domain` Bézout 整环 + `def.gcd-domain` gcd 整环 + `def.principal-ideal` 主理想 + `prop.comaximal-unit` 互素理想的单位分解 + `def.domain-gcd` 整环的最大公因子 → `prop.bezout-gcd` Bézout 整环的二元判据

由 `prop.comaximal-unit`，$(a)$ 与 $(b)$ 互素当且仅当存在 $u,v\in R$ 使 $ua+vb=1$。此时每个公因子都整除 $1$，故 $1$ 是最大公因子。反过来，设 $1$ 是最大公因子且 $(a,b)=(d)$。因 $d$ 是公因子，必有 $d\mid 1$，所以 $(a)+(b)=(d)=R$，即两理想互素。

> 在 Bézout 整环中，两个元素生成的理想的生成元就是它们的最大公因子。
