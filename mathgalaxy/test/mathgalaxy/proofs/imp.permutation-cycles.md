# 从最小返回时间读出循环，再重标号
`imp.permutation-cycles` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `def.permutation-group` 置换群与对称群 + `thm.int-division` 整数的带余除法 + `def.divides` 整除 + `prop.nat-well-order` 自然数的良序性 → `prop.permutation-cycles` 循环分解、阶与共轭

让整数加法群按 $k\cdot x=\sigma^k(x)$ 作用。有限性使序列 $x,\sigma x,\ldots$ 有重复项，用逆置换消去共同的幂，得到正的返回时间。设最小正返回时间为 $d$。前 $d$ 项两两不同，且每隔 $d$ 步重复，故恰给一个轨道上的循环。由 `prop.action-partition`，不同轨道不交，

> 续见 proofs/imp.permutation-cycles.2.md
