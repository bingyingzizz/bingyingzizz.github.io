# 与几何级数比较 $\implies$ 根值判别法
`imp.root-test` · 推出 · strong 边 · 根 `../`

`def.limsup-liminf` 数列的上、下极限 + `thm.nth-root` n 次方根 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.binomial` 二项式定理 + `def.binomial-coefficient` 二项式系数 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 → `thm.root-test` 根值判别法

若 $\alpha<1$，取 $\alpha<q<1$，由上极限是各尾部上确界的下确界，存在 $N$ 使 $\sup_{n\ge N}b_n<q$，故最终 $b_n<q$，即 $a_n<q^n$，由几何级数收敛和比较判别法得收敛。若 $\alpha>1$，则每个尾部的上确界都大于 $1$，故有无穷多个 $n$ 满足 $b_n>1$，因而 $a_n>1$，通项不趋于零，级数发散。

> 续见 proofs/imp.root-test.3.md
