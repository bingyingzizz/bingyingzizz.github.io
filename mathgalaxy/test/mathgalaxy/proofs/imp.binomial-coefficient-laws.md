# 通分与子集分类
`imp.binomial-coefficient-laws` · 推出 · strong 边 · 根 `../`

`def.factorial` 阶乘 + `def.binomial-coefficient` 二项式系数 + `thm.induction` 归纳原理与递推定义 → `prop.binomial-coefficient-laws` 二项式系数的基本性质

由 $0!=1$ 得两端系数为 $1$。若 $1\le k<n$，则通分得到

$$\frac{(n-1)!}{(k-1)!(n-k)!}+\frac{(n-1)!}{k!(n-1-k)!}=\frac{(n-1)!(k+n-k)}{k!(n-k)!}=\binom nk.$$

以 $n=0$ 为起点，递推和端点条件由归纳说明所有系数都是自然数。

对一个 n 元集合，当 $k=0$ 或 $k=n$ 时，k 元子集只有一个。若 $1\le k<n$，固定一个元素，将 k 元子集分为包含和不包含它的两类；去掉固定元素后，前者对应其余 $n-1$ 元的 $k-1$ 元子集，后者对应其余 $n-1$ 元的 k 元子集。计数满足同样递推及端点条件。由归纳，它等于上述二项式系数。
