# 把自由群上的延拓降到关系商群
`imp.group-presentation` · 推出 · strong 边 · 根 `../`

`def.group-presentation` 群的生成元与关系展示 + `def.free-group-universal` 自由群的泛性质 + `prop.quotient-by-relations` 按关系取商的同态分解判据 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `prop.group-presentation` 群展示的泛性质

由自由群的泛性质，$a$ 唯一延拓为群同态 $u:F(X)\to H$，即按字母求值。记单字母映射为 $\iota$，商群投影为 $q:F(X)\to P$。由群展示的定义，$j=q\circ\iota$。

若群同态 $h$ 满足 $h\circ j=a$，则由同态的复合律，$h\circ q$ 也是群同态，且在单字母上等于 $a$，故只能是 $u$。反之，若 $h\circ q=u$，限制到单字母上就得 $h\circ j=a$。由 `prop.quotient-by-relations`，这样的分解存在当且仅当关系集 $R$ 中的每个字在 $u$ 下的值均为 $e_H$，且此时 $h$ 唯一。
