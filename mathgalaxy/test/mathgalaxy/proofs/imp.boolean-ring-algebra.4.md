# 逐条验证两种构造，再比较复合
`imp.boolean-ring-algebra` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 + `prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.boolean-algebra` 布尔代数 + `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律 → `prop.boolean-ring-algebra` 布尔代数与含幺布尔环的对应

$\neg(ca)=(\neg c)\vee(\neg a)$，
$$\begin{aligned}ca+cb&=ca\bigl((\neg c)\vee(\neg b)\bigr)\vee\bigl((\neg c)\vee(\neg a)\bigr)cb\\&=ca(\neg b)\vee c(\neg a)b=c(a+b),\end{aligned}$$
乘法对加法的分配律成立。所以 $B$ 是有乘法单位元的布尔环。

> 续见 proofs/imp.boolean-ring-algebra.5.md
