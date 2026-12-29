# Taylor 公式给出二次估计
`imp.log-quadratic-series-criterion` · 推出 · strong 边 · 根 `../`

`thm.comparison-test` 比较判别法 + `thm.taylor` Taylor 公式 + `prop.log-properties` 实对数的乘积公式与导数 + `thm.derivative-rules` 求导法则 → `prop.log-quadratic-series-criterion` 对数二次判据

令 $h(t)=t-\log(1+t)$。由对数函数的导数公式及求导法则，$h(0)=h'(0)=0$，且 $h''(t)=1/(1+t)^2$。对 $0<|t|\le1/2$，Taylor 公式给出介于 $0$ 与 $t$ 之间的 $c$ 使
$h(t)=\frac{t^2}{2(1+c)^2},$
从而 $(2/9)t^2\le h(t)\le2t^2$；$t=0$ 时亦成立。由 $a_n\to0$，除有限项外 $|a_n|\le1/2$。两级数的尾部均非负，由比较判别法同敛散。∎
