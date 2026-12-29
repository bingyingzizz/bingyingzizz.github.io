# 按强三角不等式是否成立分类，再验证允许的幂次
`imp.ostrowski` · 推出 · strong 边 · 根 `../`

`prop.archimedean-prime-field` Archimedes 绝对值在素域上的限制 + `prop.ostrowski-nonarch` 有理数域上的非 Archimedes 绝对值分类 + `prop.p-adic-nonarch` p 进绝对值为非 Archimedes 绝对值 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.real-power` 有理指数与实数指数幂 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.log-properties` 实对数的乘积公式与导数 → `thm.ostrowski` Ostrowski 定理

性和乘法性，取任意正实数次幂仍保持这两条性质。又因 $|\cdot|_p$ 满足强三角不等式，对任意 $t>0$，由幂函数的单调性，
$$|x+y|_p^t\le\max\{|x|_p^t,|y|_p^t\}.$$
又 $|p|_p^t=p^{-t}<1$，所以它非平凡

> 续见 proofs/imp.ostrowski.6.md
