# 与几何级数比较 $\implies$ 根值判别法
`imp.root-test` · 推出 · strong 边 · 根 `../`

`def.limsup-liminf` 数列的上、下极限 + `thm.nth-root` n 次方根 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.binomial` 二项式定理 + `def.binomial-coefficient` 二项式系数 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 → `thm.root-test` 根值判别法

当 $\alpha=1$ 时，常数项 $a_n=1$ 给出发散级数，而 $a_n=1/(n(n+1))=1/n-1/(n+1)$ 给出收敛级数。后者的根值至多为 $1$，且对任意 $\varepsilon>0$，充分大时 $(1+\varepsilon)^n\ge\binom n3\varepsilon^3>n(n+1)$，故根值大于 $1/(1+\varepsilon)$，也趋于 $1$。

> $\alpha > 1$ 那一支其实不需要比较判别法 —— 它只用到「通项必须趋于零」这个必要条件。
