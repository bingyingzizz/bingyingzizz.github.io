# 用相容剩余类逐位确定数字
`imp.p-adic-digit-expansion` · 推出 · strong 边 · 根 `../`

`prop.p-adic-series-convergence` p 进级数收敛判据 + `thm.int-division` 整数的带余除法 + `prop.nat-well-order` 自然数的良序性 + `lem.p-adic-value-group` p 进绝对值的值群 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 → `thm.p-adic-digit-expansion` p 进展开的存在唯一性

**唯一性。** 设两个不同的数字族给出同一元素，令 $j$ 是它们相异的最小下标（把共同下界平移到零，再用自然数的良序性）。相减并除以 $p^j$ 得 $(a_j-b_j)+w=0$，其中 $w\in p\mathbb Z_p$：高次项的每个有限部分和都是 $p$ 的整数倍，落在以零为心、半径为 $p^{-1}$ 的闭球里，因而极限也在其中。于是 $|w|_p\le p^{-1}$，而 $a_j-b_j$ 是通常绝对

> 续见 proofs/imp.p-adic-digit-expansion.6.md
