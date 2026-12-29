# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

故 $N \le (2n)^{\sqrt{2n}}\,4^{2n/3}$。与 $N\ge4^n/(2n)$ 合并：
$$\frac{4^{n}}{2n} \le (2n)^{\sqrt{2n}}\,4^{2n/3} \iff 4^{n/3} \le (2n)^{1+\sqrt{2n}}.$$
令 $g(n) := \frac{n}{3}\ln4-(1+\sqrt{2n})\ln(2n)$。起点可用整数运算严格验证：$\sqrt{936}<153/5$ 且 $4^{780}>936^{158}$（逐次平方后相乘比较），故取自然对数再除以五可知起点为正。数值上 $g(468)=\frac{468}{3}\ln4-(1+\sqrt{936})\ln 936 \approx 216.2619-216.1548>0$。且 $g'(n)=\frac{\ln4}{3}-\frac{\ln(2n)}{\sqrt{2n}}-\frac{1+\sqrt{2n}}{n}$ 在 $n\ge468$ 时为正（后两项随 $n$ 

> 续见 proofs/imp.nt-bertrand.6.md
