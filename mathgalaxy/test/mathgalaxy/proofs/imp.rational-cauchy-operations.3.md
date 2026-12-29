# 用有界性控制乘积，用尾项估计确定符号
`imp.rational-cauchy-operations` · 推出 · strong 边 · 根 `../`

`def.cauchy-null` Cauchy 列与零列 + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号

**第 3 条。** $x$ 不是零列，故有正有理数 $\varepsilon$，使得对每个 $N$ 都有 $n\ge N$ 满足 $|x_n|\ge\varepsilon$。由 Cauchy 条件取 $N$，使 $m,n\ge N$ 时 $|x_m-x_n|<\varepsilon/2$，再取 $k\ge N$ 使 $|x_k|\ge\varepsilon$。若 $x_k\ge\varepsilon$，则 $n\ge N$ 时 $x_n>x_k-\varepsilon/2\ge\varepsilon/2$。若 $x_k\le-\varepsilon$，则 $n\ge N$ 时 $x_n<-\varepsilon/2$。取 $\delta=\varepsilon/2$ 即可。

设 $x'\sim x$，则从某项起 $|x_n-x'_n|<\delta/2$。于是在第一种情形中最终有 $x'_n>\delta/2$，在第二种情形中最终有 $x'_n<-\delta/2$，所以 $x'$ 与 $x$ 属于同一种情形。

> 续见 proofs/imp.rational-cauchy-operations.4.md
