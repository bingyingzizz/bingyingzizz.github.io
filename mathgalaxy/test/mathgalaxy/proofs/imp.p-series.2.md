# 凝聚判别法 + 几何级数 $\implies$ p-级数
`imp.p-series` · 推出 · strong 边 · 根 `../`

`thm.cauchy-condensation` Cauchy 凝聚判别法 + `thm.geometric-series` 几何级数 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `thm.nth-root` n 次方根 + `prop.power-rules` 整数指数律 + `thm.series-term-zero` 级数收敛的必要条件 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.p-series` p-级数

对正整数 $k$ 和 $r=m/d>0$，两边同取 $d$ 次幂得 $(2^k)^r=(2^r)^k=2^{kr}$。当有理数 $r$ 遍历 $(0,p)$ 时，$kr$ 恰好遍历 $(0,kp)$ 中的有理数。因而
$$(2^k)^p=\sup_{0<r<p,\,r\in\mathbb Q}2^{kr}=2^{kp}=(2^p)^k,$$
最后一步用实指数加法律。$k=0$ 时等式也成立。由凝聚判别法，原级数与 $\sum_{k\ge0}(2/2^p)^k$ 同敛散。几何级数收敛当且仅当 $2^p>2$，即 $p>1$。
