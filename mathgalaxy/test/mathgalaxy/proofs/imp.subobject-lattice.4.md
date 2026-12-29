# 用拉回与像构造格运算，再沿含入拉回得分配律
`imp.subobject-lattice` · 推出 · strong 边 · 根 `../`

`def.subobject` 子对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.pretopos` 预拓扑斯 + `prop.mono-base-change` 拉回保持单态射与子对象的交 + `prop.pretopos-factorization` 满-单分解 → `prop.subobject-lattice` 子对象构成有界格

**分配律。** 设 $i:A\rightarrowtail X$ 代表子对象 $A$。沿 $i$ 拉回保持并，故在 $A$ 的子对象格中有
$$i^{-1}(B\cup C)=i^{-1}(B)\cup i^{-1}(C).$$
另一方面，$K\to A$ 的满单分解与单态射 $i$ 复合后仍是满单分解，所以与 $i$ 复合把 $A$ 的子对象之并送到 $X$ 的子对象之并。把上式两边与 $i$ 复合，左边成为 $A\cap(B\cup C)$，右边成为 $(A\cap B)\cup(A\cap C)$。∎
