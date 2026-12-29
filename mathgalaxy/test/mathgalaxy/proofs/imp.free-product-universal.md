# 比较两种首步约化，再逐字母延拓同态
`imp.free-product-universal` · 推出 · strong 边 · 根 `../`

`def.free-product` 群的自由积 + `thm.induction` 归纳原理与递推定义 + `def.group` 群 + `def.group-hom` 群同态 + `def.product` 积 / 余积 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `prop.free-product-universal` 自由积的约化与泛性质

**约化唯一。** `def.free-product` 的每一步都缩短字长，所以必定终止。用 `thm.induction` 对字长上界归纳。空字无需约化。已知所有更短的字都有唯一约化结果，比较当前字的任意两种首步。

> 续见 proofs/imp.free-product-universal.2.md
