# 验证推出的泛性质
`imp.ring-tensor-coproduct` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.ring-hom` 环同态 + `def.balanced-map` 平衡双加性映射 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.ring-tensor-coproduct` 交换环的纤维余积是张量积

以下设 $A\ne0$。在底环上取模张量积 $D=B\otimes_A C$。规定
$$(b\otimes c)(b'\otimes c')=bb'\otimes cc'.$$
右侧对四个变量分别可加，且在每对张量因子间移动底环标量不改变结果。固定后一对变量，先由张量积的泛性质把前一对变量诱导为加法映射。后一对变量的双加性

> 续见 proofs/imp.ring-tensor-coproduct.4.md
