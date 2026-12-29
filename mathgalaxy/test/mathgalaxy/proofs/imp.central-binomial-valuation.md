# 比较分子与分母中阶乘的素因子指数
`imp.central-binomial-valuation` · 推出 · strong 边 · 根 `../`

`prop.legendre-factorial` 阶乘的素因子指数公式 + `lem.valuation-laws` p 进赋值的基本性质 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `lem.central-binomial-valuation` 中央二项式系数的素因子

由二项式系数的定义，阶乘商严格为正，再用自然数性知 $N$ 为正整数，且由阶乘公式，$N\cdot(n!)^2=(2n)!$。用 `lem.valuation-laws` 取两边的指数，再代入 `prop.legendre-factorial`，得到所述求和公式。对实数 $u\ge0$ 有 $2\lfloor u\rfloor\le\lfloor2u\rfloor<2\lfloor u\rfloor+2$。取 $u=n/p^k$，可知每一项是 $0$ 或 $1$。

当 $p^k>2n$ 时，第 $k$ 项为零。设满足 $p^k\le2n$ 的正整数 $k$ 共有 $L$ 个，则 $\operatorname{ord}_p(N)\le L$ 且 $p^L\le2n$，这就是第一条。若 $p>\sqrt{2n}$，则 $p^2>2n$，故 $L\le1$，得第二条。

> 续见 proofs/imp.central-binomial-valuation.2.md
