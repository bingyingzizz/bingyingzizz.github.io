# 逐因子比较赋值
`imp.binomial-prime-power-valuation` · 推出 · strong 边 · 根 `../`

`def.p-adic-valuation` 有理数上的 p 进赋值 + `lem.valuation-laws` p 进赋值的基本性质 + `def.binomial-coefficient` 二项式系数 → `lem.binomial-prime-power-valuation` 素数幂二项式系数的赋值

记 $v$ 为 $p$ 进赋值。由
$$\binom{n}{p^k}=\frac{n}{p^k}\prod_{j=1}^{p^k-1}\frac{n-j}{j}$$
（由二项式系数的阶乘公式约分得到，$k=0$ 时乘积为空积）和赋值的乘法公式可知只需证明每个因子 $(n-j)/j$ 的赋值为零。

对 $1\le j<p^k$ 有 $v(j)<k\le r=v(n)$。由赋值的三角不等式，$v(n-j)\ge v(j)$。若严格大于，则 $j=n-(n-j)$ 给出 $v(j)\ge\min\{v(n),v(n-j)\}>v(j)$，矛盾。故 $v(n-j)=v(j)$。于是 $v\bigl((n-j)/j\bigr)=0$，从而所求赋值等于 $v(n/p^k)=r-k$。 ∎

> 设 $p$ 是素数，$n$ 为正整数，$r$ 是 $n$ 中 $p$ 的指数，整数 $k$ 满足 $0\le k\le r$。则 $\binom{n}{p^k}$ 中 $p$ 的指数恰为 $r-k$。
