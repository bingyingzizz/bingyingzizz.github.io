# 有限域的存在与唯一性
`imp.mg4h1-finite-field-existence` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域存在 + `thm.splitting-field-unique` 分裂域唯一 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.lagrange` Lagrange 定理 + `thm.binomial` 二项式定理 → `thm.finite-field-existence` 有限域的存在与唯一性

令 $q=p^n$，取 $X^q-X$ 在 $\mathbb F_p$ 上的分裂域 $L$。形式导数为 $-1$，故有恰好 $q$ 个互异根。根集 $S=\{a:a^q=a\}$ 包含0、1，由二项式定理，特征 $p$ 时 $(a+b)^p=a^p+b^p$，且 $(ab)^p=a^pb^p$；迭代 $n$ 次得到 $q$ 次幂映射的加法与乘法性质，故对加减乘封闭，非零根之逆仍为根，故 $S$ 是域。它包含素域且 $L$ 由根生成，故 $S=L$。任意 $q$ 元域的特征为 $p$（由有限域特征与基计数），每个非零元由 Lagrange 定理满足 $a^{q-1}=1$，于是该域也是 $X^q-X$ 的分裂域。分裂域唯一性给所述同构。
