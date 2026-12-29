# 用 Bézout 恒等式排除两个绝对值都小于一的互素整数
`imp.ostrowski-nonarch` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.bezout` Bézout 恒等式 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `def.p-adic-absolute-value` p 进绝对值 + `def.log-function` 对数函数与 e + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `def.real-power` 有理指数与实数指数幂 → `prop.ostrowski-nonarch` 有理数域上的非 Archimedes 绝对值分类

任取 $p\nmid m$ 的整数 $m$。因 $p$ 是素数，$\gcd(p,m)=1$。由 Bézout 恒等式取整数 $u,v$ 使 $up+vm=1$，于是
$$1=|up+vm|\le\max\{|u||p|,|v||m|\}\le\max\{|p|,|m|\}\le1.$$
因 $|p|<1$，只能有 $|m|=1$。特别地，其他素数的绝对值全为 $1$

> 续见 proofs/imp.ostrowski-nonarch.4.md
