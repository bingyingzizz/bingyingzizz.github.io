# 有限指标集包含于有限初段，双射保持所有有限子集
`imp.nonnegative-series-finite-subsum` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `prop.extended-real-complete-order` 扩充实数的确界完备性 + `def.bijection` 单射 / 满射 / 双射 → `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性

$$\sum_{n\in F}a_n\le\sum_{n=1}^N a_n\le S.$$
故全体有限子和的上确界不超过 $S$。反之每个初段 $\{1,\ldots,N\}$ 都是有限子集，其和已包含在全体有限子和中，故 $S$ 不超过后一个上确界，两者相等。

> 续见 proofs/imp.nonnegative-series-finite-subsum.3.md
