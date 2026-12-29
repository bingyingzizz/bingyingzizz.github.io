# 对周期块求几何级数
`imp.p-adic-purely-periodic-expansion` · 推出 · strong 边 · 根 `../`

`thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.int-division` 整数的带余除法 + `thm.euler-theorem` Euler 定理 + `def.p-adic-absolute-value` p 进绝对值 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.euler-phi` Euler 函数 → `thm.p-adic-purely-periodic-expansion` 纯循环 p 进展开

反之设 $\xi=a/b$ 既约，$b>0$。由闭单位球刻画，$|a/b|_p\le1$。若 $p$ 整除 $b$，则既约性给出 $|a|_p=1$ 而 $|b|_p<1$，矛盾。故 $p$ 与 $b$ 互素。若 $b=1$，取 $m=1$；若 $b>1$，由 Euler 定理取 $m=\varphi(b)\ge1$ 使 $p^m\equiv1\pmod b$。又 $-b\le a\le0$，故 $A=-a(p^m-1)/b$ 是整数且 $0\le A\le p^m-1$，并有 $\xi=A/(1-p^m)=\sum_{k\ge0}Ap^{mk}$。对 $A$ 连续作 $m$ 次除以 $p$ 的带余除法，最后的商为零，依次所得的余数给出从低位到高位的 $m$ 个

> 续见 proofs/imp.p-adic-purely-periodic-expansion.3.md
