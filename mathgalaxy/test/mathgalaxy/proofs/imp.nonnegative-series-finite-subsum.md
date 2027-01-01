# 有限指标集包含于有限初段，双射保持所有有限子集
`imp.nonnegative-series-finite-subsum` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `prop.extended-real-complete-order` 扩充实数的确界完备性 + `def.bijection` 单射 / 满射 / 双射 → `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性

由 `prop.extended-real-complete-order`，所涉及的非负数集合在扩充实数中都有上确界。设 $S=\sup_N\sum_{n=1}^N a_n$。任取有限子集 $F\subseteq\mathbb Z_{>0}$：若 $F=\emptyset$，有限子和为 $0\le S$；否则取 $N=\max F$，由非负性


> 续见 proofs/imp.nonnegative-series-finite-subsum.2.md
