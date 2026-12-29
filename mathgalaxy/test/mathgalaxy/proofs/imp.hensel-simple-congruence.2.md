# 二项式展开逐级提升
`imp.hensel-simple-congruence` · 推出 · strong 边 · 根 `../`

`def.formal-derivative` 形式导数 + `thm.bezout` Bézout 恒等式 + `thm.binomial` 二项式定理 + `def.congruence` 同余 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.integer-congruence-laws` 同余的运算相容性 + `thm.induction` 归纳原理与递推定义 + `thm.int-division` 整数的带余除法 → `lem.hensel-simple-congruence` Hensel 引理：单根逐级提升

由于 $f'$ 的系数是整数，$f'(a_n)\equiv f'(a)\not\equiv0\pmod p$。因此方程
$$t f'(a_n)\equiv -f(a_n)/p^n\pmod p$$
模 $p$ 有唯一解（整数的 Bézout 恒等式给出 $f'(a_n)$ 的逆）。这给出唯一的提升。

位于指定的模 $p$ 类中的每个模 $p^{n+1}$ 根，约化后由归纳是唯一的模 $p^n$ 根，所以没有遗漏任何类。归纳即证明了存在性、唯一性与相容性。
