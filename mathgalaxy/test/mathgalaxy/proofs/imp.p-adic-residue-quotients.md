# 由整数的稠密性与同余条件确定商环
`imp.p-adic-residue-quotients` · 推出 · strong 边 · 根 `../`

`def.p-adic-integers` p 进整数环 + `def.quotient-ring` 商环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `prop.p-adic-integers-ring` p 进整数构成子环 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.p-adic-absolute-value` p 进绝对值 + `def.ring-hom` 环同态 + `def.zmodn` 剩余类环 + `def.ideal` 理想 → `cor.p-adic-residue-quotients` p 进整数环的有限商环

将普通整数嵌入 p 进整数环后再取商，所得复合映射的核为 $\mathbb Z\cap p^n\mathbb Z_p$。对 $x\in\mathbb Q_p$，由绝对值的乘法性及闭单位球的刻画，有
$$x\in p^n\mathbb Z_p\iff |x|_p\le p^{-n}.$$
当 $x\in\mathbb Z$ 时，这个条件等价于它是 $p^n$ 的倍数，零也满足。因此核为 $p^n\mathbb Z$。这里 $p^n\mathbb Z_p$ 是 $\mathbb Z_p$ 中由 $p^n$ 生成的主理想，因而可取商环。

> 续见 proofs/imp.p-adic-residue-quotients.2.md
