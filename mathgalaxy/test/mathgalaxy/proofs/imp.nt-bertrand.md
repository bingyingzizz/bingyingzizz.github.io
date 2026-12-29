# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

要证：对 $n > 1$ 存在素数 $p \in (n, 2n)$。记 $N := \binom{2n}{n}$。分两种情形：$n \le 467$ 用一条素数链，$n \ge 468$ 用 Erdős 的计数论证。

**情形一：$2 \le n \le 467$。** 素数链 $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631$ 中各项均为素数（对每项只需检查不超过其平方根的素数，最大只须检查到 $23$），从第二项起每项都小于前一项的两倍，且最后一个 $631 > 467$。对 $2 \le n \le 467$，取链中大于 $n$ 的最小素数 $q$，它的前一项 $p'\le n$，故 $n < q < 2p' \le 2n$。

> 续见 proofs/imp.nt-bertrand.2.md
