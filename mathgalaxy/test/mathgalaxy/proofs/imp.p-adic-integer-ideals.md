# 取非零元的最小赋值，分离单位因子
`imp.p-adic-integer-ideals` · 推出 · strong 边 · 根 `../`

`prop.nat-well-order` 自然数的良序性 + `lem.p-adic-value-group` p 进绝对值的值群 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `prop.p-adic-integers-ring` p 进整数构成子环 → `thm.p-adic-integer-ideals` p 进整数环的理想分类

由 `lem.p-adic-value-group` 和 `prop.p-adic-integer-ball`，非零理想 $I$ 的非零元素的赋值都是非负整数。由自然数的良序性，取非零元 $a\in I$ 使其赋值 $m$ 最小。由 `thm.p-adic-completion` 中的乘法性，$|p^m/a|_p=1$，故 $p^m/a\in\mathbb Z_p$，乘以所选元素得 $p^m\in I$。反过来，由赋值的最小性，$|y/p^m|_p\le1$ 对每个 $y\in I$ 都成立，零元也不例外。因此 $I=p^m\mathbb Z_p$。该理想中非零元素的最小赋值恰为 $m$，因为 $p^m$ 达到这个值，故指数唯一。

> 续见 proofs/imp.p-adic-integer-ideals.2.md
