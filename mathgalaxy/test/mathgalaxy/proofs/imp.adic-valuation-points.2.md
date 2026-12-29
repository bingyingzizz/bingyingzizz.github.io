# 由单位球恢复所有赋值比较
`imp.adic-valuation-points` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.prime-ideal` 素理想 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `def.ring-valuation` 交换环上的赋值 + `def.valuation-ring` 赋值环 → `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环

反过来取值群 $K^\times/V^\times$，按 $[u]\le[v]\iff u/v\in V$ 排序。换代表只会让比值乘以 $V$ 的单位，故比较良定义。两向不等式同时成立恰好说明比值是单位。由 $V$ 对乘法封闭得传递性，由赋值环条件得任意两类可比，同时乘以同一非零元不改变比值。若 $u/v\in V$，则 $(u+v)/v\in V$，故满足强三角不等式；$u+v=0$ 时直接成立。将零送到零后沿 $A\to K$ 拉回，就恢复唯一的赋值类。事实上，若 $b\notin\mathfrak p$，比较 $|a|\le|b|$ 就是检验 $\bar a/\bar b\in V$；若 $b\in\mathfrak p$，则只需检验 $a\in\mathfrak p$。
