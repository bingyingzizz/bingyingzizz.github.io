# 取理想的原像
`imp.noetherian-quotient-ring` · 推出 · strong 边 · 根 `../`

`def.noetherian-ring` Noether 环 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `def.ideal` 理想 → `cor.noetherian-quotient-ring` Noether 环的商环

若 $I=R$，商环只有一个元素，故 $1+I=0+I$，唯一的理想由零元生成。

若 $I$ 是真理想，则 $1\notin I$，所以商环中 $1+I\ne0+I$。令 $\pi:R\to R/I$ 为自然投影。任取商环的理想 $J$，其原像 $\pi^{-1}(J)$ 含零，对减法及乘以 $R$ 中任意元素封闭，故为 $R$ 的理想。由 Noether 环的定义，可取有限个生成元 $x_1,\ldots,x_n$。

每个 $y\in J$ 由满射性可写成 $\pi(x)$，其中 $x\in\pi^{-1}(J)$。写 $x=\sum_i a_i x_i$，得 $y=\sum_i\pi(a_i)\pi(x_i)$。而每个 $\pi(x_i)$ 都属于 $J$，所以它们生成 $J$。
