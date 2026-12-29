# 用 Bézout 恒等式排除两个绝对值都小于一的互素整数
`imp.ostrowski-nonarch` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.bezout` Bézout 恒等式 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.p-adic-absolute-value` p 进绝对值 + `def.log-function` 对数函数与 e + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.real-power` 有理指数与实数指数幂 → `prop.ostrowski-nonarch` 有理数域上的非 Archimedes 绝对值分类

对 $x\in\mathbb Q\setminus\{0\}$，提出分子、分母中所有的 $p$ 因子，写成 $x=p^k a/b$，其中 $k=\operatorname{ord}_p(x)$ 且 $p\nmid ab$。于是 $|a|=|b|=1$。令 $t=-\log|p|/\log p>0$。按正实数幂的定义，对正底数 $a$ 有 $a^s=\exp(s\log a)$

> 续见 proofs/imp.ostrowski-nonarch.6.md
