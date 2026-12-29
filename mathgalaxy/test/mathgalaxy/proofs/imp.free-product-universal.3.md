# 比较两种首步约化，再逐字母延拓同态
`imp.free-product-universal` · 推出 · strong 边 · 根 `../`

`def.free-product` 群的自由积 + `thm.induction` 归纳原理与递推定义 + `def.group` 群 + `def.group-hom` 群同态 + `def.product` 积 / 余积 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `prop.free-product-universal` 自由积的约化与泛性质

**群运算。** 记约化结果为 $R(w)$。在拼接字中可先约化任意一段，故
$$R(R(xy)z)=R(xyz)=R(xR(yz)).$$
这给出结合律。空字拼接不改变原字。一个字与其倒序逐字取逆所得的字按任一顺序拼接，都可从中间向外逐对消去，故满足 `def.group` 的全部公理。同一因子的两个字母合并正是该因子的乘法，所以 $i_A,i_B$ 保乘法，且不同元素有不同的约化字。

> 续见 proofs/imp.free-product-universal.4.md
