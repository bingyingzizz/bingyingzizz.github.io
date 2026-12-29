# 从确界到二分法，再由 Cauchy 完备性构造确界
`imp.completeness-cycle` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `def.bound` 界与确界 + `def.abs` 绝对值 |x| → `thm.completeness-equivalent` 完备性的六条等价

界为 $b_0$。若中点是上界便用它替换右端点，否则替换左端点。于是 $a_n$ 始终不是上界，$b_n$ 始终是上界。区间嵌套且长度为 $(b_0-a_0)2^{-n}\to0$，从第 $n$ 步起，所有端点都在 $[a_n,b_n]$ 内，彼此相差不超过该区间的长度。故由 (6) 左端点列收敛到某个 $s$，再由 $|b_n-s|\le b_n-a_n+|a_n-s|$ 知右端点列也趋于 $s$。每个 $t\in S$ 满足 $t\le b_n$，每个上界 $u$ 满足 $a_n<u$。取极限得 $t\le s\le u$，故 $s=\sup S$。

> 二分过程中，左端点不必是原集合的元素，只须始终不是上界。
