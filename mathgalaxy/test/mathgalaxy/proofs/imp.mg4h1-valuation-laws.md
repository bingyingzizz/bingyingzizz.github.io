# 乘积中相加指数，和中提出较小的素数幂
`imp.mg4h1-valuation-laws` · 推出 · strong 边 · 根 `../`

`def.p-adic-valuation` 有理数上的 p 进赋值 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.valuation-laws` p 进赋值的基本性质

按 `def.p-adic-valuation`，对非零有理数写 $x=p^m a/b$、$y=p^n c/d$，其中 $a,b,c,d$ 均与 $p$ 互素。由算术基本定理，$ac$ 和 $bd$ 都不被 $p$ 整除，故 $xy=p^{m+n}ac/(bd)$ 的赋值为 $m+n$。

不妨设 $m\le n$。于是
$$x+y=p^m\frac{ad+p^{n-m}bc}{bd}.$$
分母不被 $p$ 整除。分子若非零，它是整数，赋值非负，故 $\operatorname{ord}_p(x+y)\ge m$。分子若为零，左边的赋值为 $+\infty$，不等式仍成立。

若 $x=0$ 或 $y=0$，则 $\operatorname{ord}_p(xy)=+\infty=\operatorname{ord}_p(x)+\operatorname{ord}_p(y)$，且 $\operatorname{ord}_p(x+y)=\min\{\operatorname{ord}_p(x),\operatorname{ord}_p(y)\}$，其中也包括两者都为零的情形。
