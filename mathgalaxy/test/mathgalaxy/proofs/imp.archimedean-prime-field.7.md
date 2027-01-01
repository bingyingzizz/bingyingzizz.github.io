# 用二项式估计排除有界情形，再比较两种进位制
`imp.archimedean-prime-field` · 推出 · strong 边 · 根 `../`

`def.characteristic` 域的特征 + `def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `thm.binomial` 二项式定理 + `thm.int-division` 整数的带余除法 + `prop.prime-subfield` 域的特征与素域分类 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `thm.induction` 归纳原理与递推定义 + `thm.nth-root` n 次方根 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.log-function` 对数函数与 e + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.limit-order-preservation` 极限的保序性 → `prop.archimedean-prime-field` Archimedes 绝对值在素域上的限制

对整数 $a,b\ge2$，反复应用带余除法，将 $a^M$ 作 $b$ 进制展开，写成 $\sum_{j=0}^{s_M}c_jb^j$，其中 $0\le c_j<b$，且 $b^{s_M}\le a^M$。记 $\log_b a=\log a/\log b$；由 `def.log-function`、

> 续见 proofs/imp.archimedean-prime-field.8.md
