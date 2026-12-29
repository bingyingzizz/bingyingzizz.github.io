# 用二项式估计排除有界情形，再比较两种进位制
`imp.archimedean-prime-field` · 推出 · strong 边 · 根 `../`

`def.characteristic` 域的特征 + `def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `thm.binomial` 二项式定理 + `thm.int-division` 整数的带余除法 + `prop.prime-subfield` 域的特征与素域分类 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `thm.induction` 归纳原理与递推定义 + `thm.nth-root` n 次方根 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.log-function` 对数函数与 e + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-real-range` 实指数函数的单调性与值域 → `prop.archimedean-prime-field` Archimedes 绝对值在素域上的限制

两边开 $M$ 次方。对每个 $u>1$，二项式展开给 $u^M\ge\binom M2(u-1)^2$；故若实数列 $A_M$ 满足 $1\le A_M=O(M)$，则充分大时 $1\le A_M^{1/M}<u$。这对每个 $u>1$ 成立，所以 $A_M^{1/M}\to1$。此处取 $A_M=M+1$，令 $M\to\infty$，得

> 续见 proofs/imp.archimedean-prime-field.3.md
