# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

- $p \le \sqrt{2n}$：这样的素数至多 $\sqrt{2n}$ 个，由引理的第一条，每个贡献 $p^{\operatorname{ord}_p(N)} \le 2n$，合计 $\le (2n)^{\sqrt{2n}}$。
- $\sqrt{2n} < p \le 2n/3$：由引理的第二条，每个 $\operatorname{ord}_p(N) \le 1$，再由 `lem.primorial-bound`，合计 $\le \prod_{p\le 2n/3}p < 4^{2n/3}$。

> 续见 proofs/imp.nt-bertrand.5.md
