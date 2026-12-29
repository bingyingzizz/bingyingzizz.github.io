# 由单位球的紧性与开性
`imp.qp-local-field` · 推出 · strong 边 · 根 `../`

`prop.compact-basic-operations` 紧性的基本操作 + `def.local-valued-field` 局部域 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-compact` p 进整数环紧致 + `def.locally-compact-space` 局部紧空间 + `def.p-adic-absolute-value` p 进绝对值 → `cor.qp-local-field` p 进数域是非 Archimedes 局部域

该绝对值非平凡，因为 $|p|_p=p^{-1}$；由完备化定理它是非 Archimedes 的。已有的紧性定理给出 $\mathbb Z_p$ 的紧性。闭单位球是开集：对 $x\in\mathbb Z_p$，由强三角不等式，开球 $\{y:|y-x|_p<1\}$ 包含在 $\mathbb Z_p$ 中。平移与逆平移都保持距离，故平移把开集映为开集。又因紧集的连续像紧，每个 $a+\mathbb Z_p$ 都是包含 $a$ 的紧开集。这就证明了局部紧性与所述结论。
