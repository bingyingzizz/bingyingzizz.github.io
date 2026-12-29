# 非负积分的定义 $\implies$ 单调收敛定理
`imp.mct` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 + `def.integral-nonneg` 非负函数的积分 → `thm.mct` 单调收敛定理

**① 一个方向是免费的。** 由 $f_{n} \le f$ 与积分的单调性，$\int f_{n} \le \int f$，故

$$\lim_{n\to\infty} \int f_n \le \int f$$

所以只需证另一边。

**② 用简单函数从下面逼近 $f$。** 任取简单函数 $\varphi$ 满足 $0 \le \varphi \le f$，再任取 $\alpha \in (0, 1)$。下面证明 $\lim_n \int f_n \ge \alpha\int \varphi$。

> 续见 proofs/imp.mct.2.md
