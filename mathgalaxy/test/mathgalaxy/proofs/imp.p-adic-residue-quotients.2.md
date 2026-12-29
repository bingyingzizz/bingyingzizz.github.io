# 由整数的稠密性与同余条件确定商环
`imp.p-adic-residue-quotients` · 推出 · strong 边 · 根 `../`

`def.p-adic-integers` p 进整数环 + `def.quotient-ring` 商环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `prop.p-adic-integers-ring` p 进整数构成子环 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.p-adic-absolute-value` p 进绝对值 + `def.ring-hom` 环同态 + `def.zmodn` 剩余类环 + `def.ideal` 理想 → `cor.p-adic-residue-quotients` p 进整数环的有限商环

给定 $y\in\mathbb Z_p$，由于普通整数在 p 进整数环中稠密，可取 $a\in\mathbb Z$ 使 $|y-a|_p\le p^{-n}$。于是 $y-a\in p^n\mathbb Z_p$，每个剩余类都有整数代表元，故复合映射满射。由 `def.quotient-ring`，它诱导出以 $\mathbb Z/p^n\mathbb Z$ 为定义域的满射。两个代表元的像相同当且仅当它们的差属于刚才求出的核，即它们在定义域中已代表同一个剩余类。故诱导映射是单射，从而是环同构

> 续见 proofs/imp.p-adic-residue-quotients.3.md
