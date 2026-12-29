# 把系数投影到素理想的商环
`imp.gauss-content-quotient` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.prime-ideal` 素理想与极大理想 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `def.prime-ideal` 素理想 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.polynomial-content` 多项式的容度与本原多项式 → `lem.gauss-content` Gauss 容度引理

商环的自然投影保持加法和乘法，故由系数卷积公式，逐系数投影也保持多项式乘法。$f_0,g_0$ 各有系数不在 $(p)$ 中，投影后均非零，而乘积的系数全在 $(p)$ 中，矛盾。因此 $f_0g_0$ 本原。

现在 $fg=ab(f_0g_0)$。另将 $fg$ 写成它的容度乘以本原多项式，由本原表示的唯一性，得 $\operatorname{cont}(fg)\sim ab$。
