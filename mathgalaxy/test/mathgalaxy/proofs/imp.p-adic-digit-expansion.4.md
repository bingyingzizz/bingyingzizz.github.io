# 用相容剩余类逐位确定数字
`imp.p-adic-digit-expansion` · 推出 · strong 边 · 根 `../`

`prop.p-adic-series-convergence` p 进级数收敛判据 + `thm.int-division` 整数的带余除法 + `prop.nat-well-order` 自然数的良序性 + `lem.p-adic-value-group` p 进绝对值的值群 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 → `thm.p-adic-digit-expansion` p 进展开的存在唯一性

取极限即得存在性。对一般的 $x\ne0$，值群引理给出 $m=\operatorname{ord}_p(x)\in\mathbb Z$，所以 $p^{-m}x\in\mathbb Z_p$；将它展开，再把幂次平移 $m$。零的展开是全零展开。

> 续见 proofs/imp.p-adic-digit-expansion.5.md
