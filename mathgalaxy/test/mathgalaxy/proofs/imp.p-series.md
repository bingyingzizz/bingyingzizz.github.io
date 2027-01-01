# 凝聚判别法 + 几何级数 $\implies$ p-级数
`imp.p-series` · 推出 · strong 边 · 根 `../`

`thm.cauchy-condensation` Cauchy 凝聚判别法 + `thm.geometric-series` 几何级数 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `thm.nth-root` n 次方根 + `prop.power-rules` 整数指数律 + `thm.series-term-zero` 级数收敛的必要条件 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.p-series` p-级数

若 $p\le0$，由实指数幂关于指数的单调性，$n^p\le n^0=1$ 对 $n>1$ 成立。故 $1/n^p\ge1$，通项不趋于零。

设 $p>0$。对 $1\le a<b$ 和正有理数 $r=m/d$，正整数次幂与正数开方均严格递增，故 $a^r<b^r$。在实幂的确界定义中只需考虑 $0<r<p$，因为这些有理数存在，且对应的幂不小于指数非正时的幂。取上确界可得 $a^p\le b^p$（$a=1$ 时左边恒为一）。所以 $1/n^p$ 非增。

> 续见 proofs/imp.p-series.2.md
