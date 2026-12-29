# 归纳求出差，再用差比较和与积
`imp.nat-order-arithmetic` · 推出 · strong 边 · 根 `../`

`prop.nat-well-order` 自然数的良序性 + `thm.nat-arith-laws` 自然数的运算律 + `thm.induction` 归纳原理与递推定义 → `prop.nat-order-arithmetic` 自然数的序与运算

**无零因子。** 设 $m,n$ 都非零。由 `prop.nat-well-order` 写 $n=S(n')$，则 $mn=mn'+m$。由交换律和第 1 条，$mn\ge m>0$，所以 $mn\ne0$。

**乘法。** 设 $k\ne0$ 且 $m<n$，取 $p\ne0$ 使 $n=m+p$。则 $nk=mk+pk$，由第 3 条 $pk\ne0$，再由第 1 条 $mk<nk$。反过来设 $mk<nk$。若 $n\le m$，则 $nk\le mk$，矛盾，故 $m<n$。若 $mk=nk$，则 $m<n$ 与 $n<m$ 都不成立，故 $m=n$。∎
