# 用拉回与像构造格运算，再沿含入拉回得分配律
`imp.subobject-lattice` · 推出 · strong 边 · 根 `../`

`def.subobject` 子对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.pretopos` 预拓扑斯 + `prop.mono-base-change` 拉回保持单态射与子对象的交 + `prop.pretopos-factorization` 满-单分解 → `prop.subobject-lattice` 子对象构成有界格

**像及其拉回。** 对 $h:A\to X$，由 `prop.pretopos-factorization`，$h$ 分解为 $A\twoheadrightarrow\operatorname{im}h\rightarrowtail X$，其中的单态射代表使 $h$ 经它分解的最小子对象。沿 $X'\to X$ 拉回这个分解，由 `def.pretopos` 满态射仍满，由 `prop.mono-base-change` 单态射仍单。由满单分解的唯一性，所得就是 $h$ 拉回后的满单分解，故取像与拉回交换。

> 续见 proofs/imp.subobject-lattice.2.md
