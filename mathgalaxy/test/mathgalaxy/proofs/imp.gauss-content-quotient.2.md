# 把系数投影到素理想的商环
`imp.gauss-content-quotient` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.prime-ideal` 素理想与极大理想 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `def.prime-ideal` 素理想 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.polynomial-content` 多项式的容度与本原多项式 → `lem.gauss-content` Gauss 容度引理

整环上的多项式环仍是整环，故 $f_0g_0\ne0$。若它不本原，则其容度有不可约因子 $p$。在唯一分解整环中，不可约元必为素元，故 $(p)$ 是真理想，且 $xy\in(p)$ 蕴含 $x\in(p)$ 或 $y\in(p)$。所以 $(p)$ 是素理想，商环 $R/(p)$ 是整环，因而 $(R/(p))[X]$ 也是整环。这里无须假设 $(p)$ 极大。

> 续见 proofs/imp.gauss-content-quotient.3.md
