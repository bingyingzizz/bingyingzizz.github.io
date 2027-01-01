# 相邻幂作差，底数小于一时用倒数反序
`imp.integer-power-exponent-monotone` · 推出 · strong 边 · 根 `../`

`def.power` 整数幂 + `prop.power-rules` 整数指数律 + `prop.order-rules` 序与四则运算 → `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性

当 $a>1$ 时，非负整数幂的正性由归纳得到，负整数幂则由正数的倒数仍为正得到。因此对每个整数 $n$，由 `prop.power-rules` 的指数律及有序域的运算保序性，
$$a^{n+1}-a^n=a^n(a-1)>0.$$
故 $n\mapsto a^n$ 在整数上严格递增。若 $m<n$，逐步比较得到 $a^m<a^n$；反之若 $a^m<a^n$，$m=n$ 或 $m>n$ 均不可能，故 $m<n$。

> 续见 proofs/imp.integer-power-exponent-monotone.2.md
