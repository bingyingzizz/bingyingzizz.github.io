# 用递减函数把赋值的下界变成绝对值的上界
`imp.mg4h1-p-adic-nonarch` · 推出 · strong 边 · 根 `../`

`def.p-adic-absolute-value` p 进绝对值 + `lem.valuation-laws` p 进赋值的基本性质 → `prop.p-adic-nonarch` p 进绝对值为非 Archimedes 绝对值

由 `def.p-adic-absolute-value`，$|0|_p=0$，而非零有理数的赋值为有限整数，故 $x\ne0$ 时 $|x|_p=p^{-\operatorname{ord}_p(x)}>0$。若 $xy\ne0$，由 `lem.valuation-laws` 得 $|xy|_p=p^{-\operatorname{ord}_p(x)-\operatorname{ord}_p(y)}=|x|_p|y|_p$。若 $x=0$ 或 $y=0$，则等式两边都为零。

约定 $p^{-\infty}=0$。由于 $t\mapsto p^{-t}$ 递减，赋值不等式 $\operatorname{ord}_p(x+y)\ge\min\{\operatorname{ord}_p(x),\operatorname{ord}_p(y)\}$ 给出
$$|x+y|_p\le\max\{|x|_p,|y|_p\}\le |x|_p+|y|_p.$$
所以这是非 Archimedes 绝对值。
