# 用差的核表示等化子
`imp.left-exact-criterion` · 推出 · strong 边 · 根 `../`

`def.exact-functor` 正合函子 + `def.additive-functor` 加法函子 + `def.preserves-limit` 保极限的函子 + `def.abelian-category` 阿贝尔范畴 + `prop.pre-abelian-finite-limits` 预阿贝尔范畴的有限极限判据 + `def.kernel-cokernel` 核与余核 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 → `prop.left-exact-criterion` 左正合性的判据

**充分性。** 设 $F$ 加法且保持左正合列。于是 $F$ 保持有限积。对任意态射 $g$，把它的核箭头接在 $g$ 之前就得到左正合列，故 $F$ 保持核。

对平行态射 $u,v:X\to Y$，有 $ut=vt$ 当且仅当 $(u-v)t=0$。因此 $u,v$ 的等化子就是 $u-v$ 的核。由加法性，$F(u-v)=F(u)-F(v)$，所以这个核的像正是 $F(u),F(v)$ 的等化子。保持有限积与等化子即可保持所有有限极限，故 $F$ 左正合。

> 续见 proofs/imp.left-exact-criterion.3.md
