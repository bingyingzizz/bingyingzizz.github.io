# 用相容剩余类逐位确定数字
`imp.p-adic-digit-expansion` · 推出 · strong 边 · 根 `../`

`prop.p-adic-series-convergence` p 进级数收敛判据 + `thm.int-division` 整数的带余除法 + `prop.nat-well-order` 自然数的良序性 + `lem.p-adic-value-group` p 进绝对值的值群 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 → `thm.p-adic-digit-expansion` p 进展开的存在唯一性

**存在性。** 先设 $x\in\mathbb Z_p$。由 $n=1$ 时的商同构和整数的带余除法，存在唯一的数字 $a_0\in\{0,\ldots,p-1\}$ 使 $x-a_0\in p\mathbb Z_p$。令 $x_1=(x-a_0)/p\in\mathbb Z_p$，并重复此过程：$x_{j+1}=(x_j-a_j)/p$，其中 $x_0=x$。于是
$$x=\sum_{j=0}^{M}a_jp^j+p^{M+1}x_{M+1},\qquad |p^{M+1}x_{M+1}|_p\le p^{-M-1}.$$
取 $M=n-1$，余项属于 $p^n\mathbb Z_p$，且部分和介于零与 

> 续见 proofs/imp.p-adic-digit-expansion.3.md
