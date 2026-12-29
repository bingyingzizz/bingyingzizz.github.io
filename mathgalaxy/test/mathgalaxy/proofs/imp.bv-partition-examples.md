# 用分割估计变差与振荡函数的临界指数
`imp.bv-partition-examples` · 推出 · strong 边 · 根 `../`

`def.bounded-variation` 有界变差函数 + `thm.mvt` Lagrange 中值定理 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.bv-oscillation` 幂次振荡函数有界变差的临界指数 → `prop.bv-examples` 有界变差函数的例子与基本性质

**(1)–(2)** 递增函数的分割和为 $F(x)-F(x_0)$，令起点趋于负无穷即得公式。逐项使用三角不等式给出 $T_{\alpha F+\beta G}\le|\alpha|T_F+|\beta|T_G$，零函数也在 $BV$ 中。

**(3)–(4)** 对实值函数，若 $|F^{\prime}|\le M$，由中值定理，每段增量的模至多是段长乘以 $M$。复值时对每段乘以使增量成为非负实数的单位复数，再对实部用中值定理即可。因此 $\operatorname{Var}_{[a,b]}F\le M(b-a)$。正弦函数可取 $M=1$。

> 续见 proofs/imp.bv-partition-examples.2.md
