# 比较两种首步约化，再逐字母延拓同态
`imp.free-product-universal` · 推出 · strong 边 · 根 `../`

`def.free-product` 群的自由积 + `thm.induction` 归纳原理与递推定义 + `def.group` 群 + `def.group-hom` 群同态 + `def.product` 积 / 余积 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `prop.free-product-universal` 自由积的约化与泛性质

若两步作用的位置不交，交换先后次序便得到同一个字。若删除单位元与合并相邻字母重叠，由单位元律，两种首步得到相同的字。若两次不同的合并重叠，则涉及同一群内的三个连续字母 $a,b,c$。两边再合并一次，由结合律 $(ab)c=a(bc)$ 得到同一个字。故两条路径总能到达一个共同的较短字。由归纳假设，两条路径的最终结果都等于这个较短字的约化结果。

> 续见 proofs/imp.free-product-universal.3.md
