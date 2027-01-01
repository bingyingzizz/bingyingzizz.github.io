# 有限指标集包含于有限初段，双射保持所有有限子集
`imp.nonnegative-series-finite-subsum` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `prop.extended-real-complete-order` 扩充实数的确界完备性 + `def.bijection` 单射 / 满射 / 双射 → `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性

这个论证只比较非负有限子和，不在无穷值之间做减法。

> 设 $(a_n)_{n\ge1}$ 为非负实数列，其级数和按部分和的上确界定义，在 $[0,+\infty]$ 中有
$$\sum_{n=1}^{\infty}a_n
=\sup\left\{\sum_{n\in F}a_n:F\subseteq\mathbb Z_{>0},\ F\text{ 有限}\right\}.$$
空有限子集的和为 $0$。因此对任意双射 $\sigma:\mathbb Z_{>0}\to\mathbb Z_{>0}$，
$$\sum_{n=1}^{\infty}a_{\sigma(n)}=\sum_{n=1}^{\infty}a_n,$$
即使两侧的值是 $+\infty$ 也成立。
