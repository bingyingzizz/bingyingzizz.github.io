# 固定一个元素，按该点的取值把映射分成两类
`imp.finite-power-set-count` · 推出 · strong 边 · 根 `../`

`prop.power-set-binary-functions` 子集与二值映射的对应 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `def.equinumerous` 等势 + `def.nat-arith` 自然数的加法与乘法 → `cor.finite-power-set-count` 有限集的子集个数

在 `thm.induction` 的递推部分中取初值 $1$ 和规则 $m\mapsto m+m$，得到满足 $2^0=1$ 与 $2^{n+1}=2^n+2^n$ 的唯一函数 $n\mapsto2^n$。

由 `prop.nat-well-order`，隶属关系是自然数集上的严格序，故自然数 $n$ 满足 $n\notin n$，并集 $n+1=n\cup\{n\}$ 不相交。

> 续见 proofs/imp.finite-power-set-count.2.md
