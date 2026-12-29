# 非负积分的定义 $\implies$ 单调收敛定理
`imp.mct` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 + `def.integral-nonneg` 非负函数的积分 → `thm.mct` 单调收敛定理

**④ 让 $n \to \infty$。** 由简单函数积分的性质 (d)，$A \mapsto \int_A \varphi d\mu$ 是 $\mathcal{M}$ 上的**测度**；把它用在递增列 $E_{n} \uparrow X$ 上，用测度的下连续性：

$$\lim_{n\to\infty} \int_{E_n} \varphi = \int_X \varphi = \int \varphi$$

所以 $\lim_n \int f_n \ge \alpha\int \varphi$。

> 续见 proofs/imp.mct.4.md
