# 验证推出的泛性质
`imp.ring-tensor-coproduct` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.ring-hom` 环同态 + `def.balanced-map` 平衡双加性映射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积

先处理 $A=0$。保单位同态也保零，故 $B=C=0$，任何余锥的顶点也只能是零环。此时约定仍从以 $B\times C$ 为基的自由阿贝尔群出发，模去两变量的加法关系及平衡关系 $(ab)\otimes c=b\otimes(ac)$。唯一生成元 $x=0\otimes0$ 满足 $x=(0+0)\otimes0=x+x$，所以 $x=0$。所得零群上只

> 续见 proofs/imp.ring-tensor-coproduct.2.md
