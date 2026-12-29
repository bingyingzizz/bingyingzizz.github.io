# 有限不交球族的弱型估计
`imp.maximal-theorem` · 推出 · strong 边 · 根 `../`

`prop.maximal-lsc` 极大函数的下半连续性 + `def.maximal-function` 极大函数 + `lem.covering` 覆盖引理 + `thm.termwise-integration` 逐项积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 → `thm.maximal-theorem` 极大定理

**用不交性求和。** 因各球不交，球上示性函数之和至多为一。对各球上截取的非负函数用 `thm.termwise-integration`（有限和后补零）和 `prop.nonnegative-integral-order`，得
$$c<3^n\sum_j m(B_j)<\frac{3^n}{\alpha}\sum_j\int_{B_j}|f|\,\mathrm dy\le\frac{3^n}{\alpha}\|f\|_1.$$
右端有限且与 $c$ 无关，所以 $m(E_\alpha)$ 不可能无穷大。对所有这样的 $c$ 取上确界，得 $m(E_\alpha)\le3^n\|f\|_1/\alpha$。

> 对每个有限实数 $c<m(E_\alpha)$，覆盖引理给出总测度大于 $3^{-n}c$ 的有限不交球族。球族可以随 $c$ 改变，最终的积分上界却与 $c$ 无关。
