# Bertrand 假设　`thm.bertrand`　·　说明
根 `../`

Bertrand 的猜想由 Chebyshev 证明，后来 Erdős 给出了基于二项式系数的初等证明。

对 $n\ge468$，证明以中央二项式系数 $\binom{2n}{n}$ 为计数对象。一方面它至少为 $4^n/(2n)$，另一方面，假设区间内没有素数，就可以按素因子大小分段估计指数 $\operatorname{ord}_p$（见 `lem.central-binomial-valuation`），得到与此矛盾的上界。较小的 $n$ 用一条有限素数链处理。

用素数计数函数表示，结论是 $\pi(2n) - \pi(n) \ge 1$。素数定理还给出这个差的渐近等价式 $\pi(2n)-\pi(n)\sim n/\log n$。
