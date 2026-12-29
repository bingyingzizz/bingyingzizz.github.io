# 从最小返回时间读出循环，再重标号
`imp.permutation-cycles` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `def.permutation-group` 置换群与对称群 + `thm.int-division` 整数的带余除法 + `def.divides` 整除 + `prop.nat-well-order` 自然数的良序性 → `prop.permutation-cycles` 循环分解、阶与共轭

用整数带余除法把指数除以 $d$，所得余数与原指数把 $x$ 送到同一点。由最小性，返回 $x$ 当且仅当余数为零。因此一个正幂为恒等，当且仅当每个循环长度都整除指数。各长度的乘积是一个正公倍数，由 `prop.nat-well-order`，正公倍数中有最小者，这就是置换

> 续见 proofs/imp.permutation-cycles.4.md
