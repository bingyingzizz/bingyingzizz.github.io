# 验证推出的泛性质
`imp.ring-tensor-coproduct` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.ring-hom` 环同态 + `def.balanced-map` 平衡双加性映射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积

自然同态 $\beta(b)=b\otimes1$、$\gamma(c)=1\otimes c$ 保幺且在底环上一致。上面的映射满足 $\varphi\beta=f$、$\varphi\gamma=g$，而这些等式和 $b\otimes c=\beta(b)\gamma(c)$ 唯一确定该同态。因此得到推出。

> 续见 proofs/imp.ring-tensor-coproduct.8.md
