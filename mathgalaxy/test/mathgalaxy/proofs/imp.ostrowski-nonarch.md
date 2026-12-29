# 用 Bézout 恒等式排除两个绝对值都小于一的互素整数
`imp.ostrowski-nonarch` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.bezout` Bézout 恒等式 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.p-adic-absolute-value` p 进绝对值 + `def.log-function` 对数函数与 e + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.real-power` 有理指数与实数指数幂 → `prop.ostrowski-nonarch` 有理数域上的非 Archimedes 绝对值分类

由绝对值的乘法性及正定性，$|1|=|1|^2>0$，故 $|1|=1$，又 $|-1|^2=1$，故 $|-1|=1$。把正整数写成若干个 $1$ 的和，反复使用强三角不等式，再计入负数和零，得到每个整数 $n$ 都满足 $|n|\le1$。

> 续见 proofs/imp.ostrowski-nonarch.2.md
