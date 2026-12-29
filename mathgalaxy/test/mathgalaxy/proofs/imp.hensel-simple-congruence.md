# 二项式展开逐级提升
`imp.hensel-simple-congruence` · 推出 · strong 边 · 根 `../`

`def.formal-derivative` 形式导数 + `thm.bezout` Bézout 恒等式 + `thm.binomial` 二项式定理 + `def.congruence` 同余 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.integer-congruence-laws` 同余的运算相容性 + `thm.induction` 归纳原理与递推定义 + `thm.int-division` 整数的带余除法 → `lem.hensel-simple-congruence` Hensel 引理：单根逐级提升

$n=1$ 时，给定的剩余类即满足要求且唯一。给定模 $p^n$ 的唯一类的一个代表 $a_n$，它上方的模 $p^{n+1}$ 的每个类都可表为 $a_n+p^nt$，其中 $t\bmod p$ 唯一。用二项式定理展开 $f\in\mathbb Z[X]$ 的每个单项式得
$$f(a_n+p^nt)\equiv f(a_n)+p^ntf'(a_n)\pmod{p^{n+1}},$$
这里用到形式导数的定义 $f'=\sum_{i\ge1}ic_iX^{i-1}$，因为每个阶数至少为 $2$ 的项都被 $p^{2n}$ 整除，而 $2n\ge n+1$。

> 续见 proofs/imp.hensel-simple-congruence.2.md
