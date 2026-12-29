# 非负积分的定义 $\implies$ 单调收敛定理
`imp.mct` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 + `def.integral-nonneg` 非负函数的积分 → `thm.mct` 单调收敛定理

**③ 把 $\alpha\varphi$ 搬进 $E_{n}$。** 令 $E_n = \{x : f_n(x) \ge \alpha\varphi(x)\}$，它们可测。因为 $f_{n}$ 递增，$E_{n}$ 是递增的。又 $\bigcup_n E_n = X$：若 $\varphi(x) = 0$，则 $x \in E_1$；若 $\varphi(x) > 0$，则 $\alpha\varphi(x) < \varphi(x) \le f(x)$（这里用到 $\alpha < 1$），而 $f_{n}(x) \uparrow f(x)$，所以某个 $n$ 使 $f_{n}(x) > \alpha\varphi(x)$。于是

$$\int f_n \ge \int_{E_n} f_n \ge \alpha\int_{E_n} \varphi$$

> 续见 proofs/imp.mct.3.md
