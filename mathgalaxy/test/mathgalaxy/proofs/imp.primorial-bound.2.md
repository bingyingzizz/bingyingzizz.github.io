# 用奇次二项式系数归纳
`imp.primorial-bound` · 推出 · strong 边 · 根 `../`

`thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.induction` 归纳原理与递推定义 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `lem.primorial-bound` 素数乘积的上界

若 $x=2m+1$ 且 $m\ge1$，考虑整数
$$\binom{2m+1}{m}=\frac{(2m+1)!}{m!\,(m+1)!}.$$
满足 $m+1<p\le2m+1$ 的素数 $p$ 整除分子而不整除分母，故整除这个二项式系数。由算术基本定理，这些互异素数之积也整除它。又 $\binom{2m+1}{m}=\binom{2m+1}{m+1}$，这两项都出现在 $(1+1)^{2m+1}$ 的展开中，故 $\binom{2m+1}{m}\le4^m$。对 $m+1<x$ 用归纳假设，得
$$\prod_{p\le2m+1}p\le4^m\prod_{p\le m+1}p<4^m\cdot4^{m+1}=4^{2m+1}.$$
归纳完成。对正数取对数，即得 $\theta(x)<x\log4$。
