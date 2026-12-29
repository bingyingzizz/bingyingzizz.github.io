# 非负积分的定义 $\implies$ 单调收敛定理
`imp.mct` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 + `def.integral-nonneg` 非负函数的积分 → `thm.mct` 单调收敛定理

**⑤ 收尾。** 令 $\alpha \to 1$ 得 $\lim_n \int f_n \ge \int \varphi$。再对一切满足 $0 \le \varphi \le f$ 的简单函数 $\varphi$ 取上确界，由 $\int f$ 的定义得 $\lim_n \int f_n \ge \int f$（$\int f = \infty$ 时同样成立：右端任意大的有限数都被某个 $\int\varphi$ 超过）。与 ① 合起来就是等号。$\blacksquare$

> 续见 proofs/imp.mct.5.md
