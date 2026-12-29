# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

令 $m=(a_n+b_n)/2$。若 $m$ 是上界就取 $(a_{n+1},b_{n+1})=(a_n,m)$，否则取 $(m,b_n)$。这样每步唯一确定，左端始终不是上界，右端始终是上界。区间嵌套，长度为 $(b_0-a_0)2^{-n}$。对任意正有理数 $\varepsilon$，由 $2^n\ge n+1$ 和有理数的 Archimedes 性，长度最终小于 $\varepsilon$。故两端分别构成有理 Cauchy 列，且差为零列，记其公共等价类为 $\alpha$。

> 续见 proofs/imp.real-ordered-field.8.md
