# 对水平集取可数并
`imp.integral-zero-iff` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-simple` 简单函数的积分 + `prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.measure-basic` 测度的基本性质 + `def.ae` 几乎处处 → `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零

若 $f=0$ 几乎处处，由非负积分的零集不变性得 $\int f=0$。反过来，设 $\int f=0$。对每个 $n\ge1$ 取可测集 $A_n=\{f>1/n\}$；由 $\frac1n\chi_{A_n}\le f$ 及简单函数积分和非负积分的单调性，

$$\frac1n\mu(A_n)\le\int f\,d\mu=0,$$

故每个 $A_n$ 为零集。而 $\{f>0\}=\bigcup_{n\ge1}A_n$ 为零集的可数并，仍为零集。于是 $f=0$ 几乎处处。
