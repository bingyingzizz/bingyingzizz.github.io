# 用对角态射与余对角态射恢复加法
`imp.hom-enrichment-unique` · 推出 · strong 边 · 根 `../`

`def.additive-category` 加法范畴 + `def.pre-additive-category` 预加法范畴 + `def.zero-object` 零对象 + `prop.biproduct-is-product` 二元积与余积的等价性 → `prop.hom-enrichment-unique` 预加性结构唯一

先固定底层范畴的零对象 $O$。不论怎样给各态射集赋予使复合双线性的加法，唯一的态射 $X\to O$ 和 $O\to Y$ 都只能是对应群的零元。由复合的双线性，它们的复合就是 $0_{X,Y}$。因此零态射与加法的选择无关。

固定原来的两个双积 $M\oplus M$ 和 $N\oplus N$。双积的投影给出积，含入给出余积。这些泛性质不涉及加法。记投影为 $p_j^M,p_j^N$，记第二个双积的含入为 $i_j^N$。对角态射 $\Delta_M$ 和余对角态射 $\nabla_N$ 分别由 $p_j^M\Delta_M=1_M$ 和 $\nabla_N i_j^N=1_N$ 确定。

> 续见 proofs/imp.hom-enrichment-unique.2.md
