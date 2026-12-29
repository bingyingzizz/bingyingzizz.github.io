# 比较两种首步约化，再逐字母延拓同态
`imp.free-product-universal` · 推出 · strong 边 · 根 `../`

`def.free-product` 群的自由积 + `thm.induction` 归纳原理与递推定义 + `def.group` 群 + `def.group-hom` 群同态 + `def.product` 积 / 余积 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `prop.free-product-universal` 自由积的约化与泛性质

**延拓。** 给来自 $A$ 的字母取像 $u(a)$，给来自 $B$ 的字母取像 $v(b)$，再按字序在 $H$ 中相乘，空积取单位元。由群同态保乘法和单位元，两种约化均不改变这个乘积，故拼接后约化对应于在 $H$ 中相乘。这就给出同态 $h$。每个字都是其字母的积，故所要求的限制唯一确定 $h$。这正是 `def.product` 中余积的泛性质。
