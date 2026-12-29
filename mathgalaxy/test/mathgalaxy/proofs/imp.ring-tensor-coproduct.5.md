# 验证推出的泛性质
`imp.ring-tensor-coproduct` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.ring-hom` 环同态 + `def.balanced-map` 平衡双加性映射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积

任给一个余锥，即有单位元的交换环 $E$ 和在底环上相容的保幺同态 $f:B\to E$、$g:C\to E$，映射 $(b,c)\mapsto f(b)g(c)$ 是平衡双加性映射，因为 $f$ 与 $g$ 在 $A$ 上一致，底环标量移到另一因子不改变乘积。故诱导唯一加法映射 $\varphi:D\to E$。它把 $1\otimes1$ 送到 $1_E$，

> 续见 proofs/imp.ring-tensor-coproduct.6.md
