# 用拉回与像构造格运算，再沿含入拉回得分配律
`imp.subobject-lattice` · 推出 · strong 边 · 根 `../`

`def.subobject` 子对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.pretopos` 预拓扑斯 + `prop.mono-base-change` 拉回保持单态射与子对象的交 + `prop.pretopos-factorization` 满-单分解 → `prop.subobject-lattice` 子对象构成有界格

**交与并。** 按 `def.subobject`，子对象是单态射的同构类，按因子分解排序。由 `prop.mono-base-change`，单态射的拉回仍单，且同时经两个子对象分解等价于按 `def.fibered-product` 经其拉回分解，因此
$$X_1\cap X_2=X_1\times_X X_2.$$
由余积泛性质，一个子对象同时包含二者，当且仅当从二者余积出发的典范箭头经它分解。因此最小上界为
$$X_1\cup X_2=\operatorname{im}(X_1\coprod X_2\to X).$$

> 续见 proofs/imp.subobject-lattice.3.md
