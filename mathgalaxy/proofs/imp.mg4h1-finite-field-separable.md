# 有限域扩张可分
`imp.mg4h1-finite-field-separable` · 推出 · strong 边 · 根 `../`

`thm.multiple-root-gcd` 重根的最大公因式判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.lagrange` Lagrange 定理 + `def.algebraic-element` 代数元与极小多项式 → `cor.finite-field-separable` 有限域扩张可分

设 $E/F$ 为有限域扩张，$|E|=p^n$ 且 $\operatorname{char}E=p$。由 Lagrange 定理，$a^{p^n}=a$ 对每个 $a\in E$ 成立。$X^{p^n}-X\in F[X]$ 的导数为 $-1$，故在分裂域中无重根。每个 $a$ 在 $F$ 上的极小多项式整除该多项式，故无重根。于是 $E/F$ 可分。
