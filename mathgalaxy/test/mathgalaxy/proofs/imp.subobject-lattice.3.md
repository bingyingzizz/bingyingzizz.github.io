# 用拉回与像构造格运算，再沿含入拉回得分配律
`imp.subobject-lattice` · 推出 · strong 边 · 根 `../`

`def.subobject` 子对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.pretopos` 预拓扑斯 + `prop.mono-base-change` 拉回保持单态射与子对象的交 + `prop.pretopos-factorization` 满-单分解 → `prop.subobject-lattice` 子对象构成有界格

**界与稳定性。** 最大元是恒等态射。空余积在拉回下仍是始对象，故始对象到 $X$ 的箭头的核对也是始对象，两个投影相等，因而该箭头单，给出最小元。沿任意态射拉回保持恒等态射、拉回、有限余积和上述像分解，所以保持两个界、交与并。

> 续见 proofs/imp.subobject-lattice.4.md
