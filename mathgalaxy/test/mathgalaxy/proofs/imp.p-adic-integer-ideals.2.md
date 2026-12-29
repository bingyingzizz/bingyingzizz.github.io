# 取非零元的最小赋值，分离单位因子
`imp.p-adic-integer-ideals` · 推出 · strong 边 · 根 `../`

`prop.nat-well-order` 自然数的良序性 + `lem.p-adic-value-group` p 进绝对值的值群 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `prop.p-adic-integers-ring` p 进整数构成子环 → `thm.p-adic-integer-ideals` p 进整数环的理想分类

零理想由零生成。再由 `prop.p-adic-integers-ring` 知整数环是整环，因而是主理想整环。由于 $|1/p|_p=p>1$，$p\mathbb Z_p$ 是真理想。其余真理想或为零，或满足 $m\ge1$，故全包含在这个理想中。因此它是唯一的极大理想。
