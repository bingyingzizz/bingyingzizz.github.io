# 有限指标集包含于有限初段，双射保持所有有限子集
`imp.nonnegative-series-finite-subsum` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `prop.extended-real-complete-order` 扩充实数的确界完备性 + `def.bijection` 单射 / 满射 / 双射 → `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性

若 $\sigma$ 为双射，则它在指标的有限子集之间诱导双射 $F\mapsto\sigma(F)$。对应的有限子和满足 $\sum_{n\in F}a_{\sigma(n)}=\sum_{m\in\sigma(F)}a_m$。两列所有有限子和组成的集合完全相同，故上确界相同，由刚证等式得到两级数的和相同。

> 续见 proofs/imp.nonnegative-series-finite-subsum.4.md
