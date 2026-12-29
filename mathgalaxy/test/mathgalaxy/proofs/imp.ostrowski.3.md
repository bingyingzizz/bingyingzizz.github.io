# 按强三角不等式是否成立分类，再验证允许的幂次
`imp.ostrowski` · 推出 · strong 边 · 根 `../`

`prop.archimedean-prime-field` Archimedes 绝对值在素域上的限制 + `prop.ostrowski-nonarch` 有理数域上的非 Archimedes 绝对值分类 + `prop.p-adic-nonarch` p 进绝对值为非 Archimedes 绝对值 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.real-power` 有理指数与实数指数幂 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.log-properties` 实对数的乘积公式与导数 → `thm.ostrowski` Ostrowski 定理

反过来，先说明正实数幂的运算：对 $a>0$ 有 $a^t=\exp(t\log a)$。这个等式对有理指数由正实根的唯一性和指数的加法公式成立，再由实数幂的确界定义及指数函数的连续性推广到实指数（

> 续见 proofs/imp.ostrowski.4.md
