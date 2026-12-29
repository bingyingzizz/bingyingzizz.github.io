# 按素数幂的倍数双重计数
`imp.legendre-factorial` · 推出 · strong 边 · 根 `../`

`def.p-adic-valuation` 有理数上的 p 进赋值 + `lem.valuation-laws` p 进赋值的基本性质 + `def.factorial` 阶乘 → `prop.legendre-factorial` 阶乘的素因子指数公式

$m=0$ 时，由阶乘定义 $0!=1$，两边都为零。设 $m\ge1$。对正整数 $j$，$\operatorname{ord}_p(j)$ 等于满足 $p^k\mid j$ 的正整数 $k$ 的个数。由阶乘定义 $m!=\prod_{j=1}^m j$ 与 `lem.valuation-laws` 中的乘法公式，
$$\operatorname{ord}_p(m!)=\sum_{j=1}^m\operatorname{ord}_p(j)=\sum_{j=1}^m\sum_{\substack{k\ge1\\p^k\mid j}}1.$$
这里只有有限个非零项，可以先对 $j$ 求和。固定 $k$ 时，$1,\ldots,m$ 中 $p^k$ 的倍数恰有 $\lfloor m/p^k\rfloor$ 个，故得公式。
