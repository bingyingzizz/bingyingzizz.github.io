# 用差的核表示等化子
`imp.left-exact-criterion` · 推出 · strong 边 · 根 `../`

`def.exact-functor` 正合函子 + `def.additive-functor` 加法函子 + `def.preserves-limit` 保极限的函子 + `def.abelian-category` 阿贝尔范畴 + `prop.pre-abelian-finite-limits` 预阿贝尔范畴的有限极限判据 + `def.kernel-cokernel` 核与余核 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 → `prop.left-exact-criterion` 左正合性的判据

**必要性。** 设 $F$ 左正合，即保持有限极限。源范畴是阿贝尔范畴，因而是预阿贝尔范畴，具有所有有限极限。特别地，$F$ 保持有限积，包括空积。由加法函子的刻画，$F$ 是加法函子，因而保持零对象和零态射。

给定左正合列 $0\to A\xrightarrow{i}B\xrightarrow{g}C$，$i$ 是 $g$ 与 $0_{B,C}$ 的等化子。这个等化子是有限极限，所以 $F(i)$ 是 $F(g)$ 与 $0_{F(B),F(C)}$ 的等化子，即 $F(g)$ 的核。故像列左正合。

> 续见 proofs/imp.left-exact-criterion.2.md
