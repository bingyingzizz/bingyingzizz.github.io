# 用奇次二项式系数归纳
`imp.primorial-bound` · 推出 · strong 边 · 根 `../`

`thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.induction` 归纳原理与递推定义 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `lem.primorial-bound` 素数乘积的上界

将 $x$ 换成 $\lfloor x\rfloor$，左端不变而右端不增，故只需对正整数 $x$ 用强归纳证明。$x=1,2$ 时，两边分别为 $1<4$ 和 $2<16$。

若 $x>2$ 为偶数，则 $x$ 不是素数，由归纳假设
$$\prod_{p\le x}p=\prod_{p\le x-1}p<4^{x-1}<4^x.$$

> 续见 proofs/imp.primorial-bound.2.md
