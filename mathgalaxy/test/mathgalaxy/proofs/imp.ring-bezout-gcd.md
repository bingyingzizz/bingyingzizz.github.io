# 比较理想的生成元与最大公因子
`imp.ring-bezout-gcd` · 推出 · strong 边 · 根 `../`

`def.bezout-domain` Bézout 整环 + `def.gcd-domain` gcd 整环 + `def.principal-ideal` 主理想 + `prop.comaximal-unit` 互素理想的单位分解 + `def.domain-gcd` 整环的最大公因子 → `prop.bezout-gcd` Bézout 整环的二元判据

若 $(a,b)=(d)$，则 $a,b\in(d)$，所以 $d$ 同时整除二者。又 $d\in(a,b)$，可写成 $d=ua+vb$，故任一公因子都整除 $d$。反过来，若最大公因子 $d$ 有这样的表示，则 $d\in(a,b)$ 且 $a,b\in(d)$，故 $(a,b)=(d)$。

在 Bézout 整环中，每个 $(a,b)$ 都是主理想。反之，若每对元素都有上述表示，就可在任一有限生成理想中把两个生成元换成一个这样的最大公因子，理想不变。反复归并直到只剩一个生成元即可。空生成集给出零理想 $(0)$。

> 续见 proofs/imp.ring-bezout-gcd.2.md
