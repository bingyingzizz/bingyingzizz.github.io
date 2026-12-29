# 把平行箭头的等化子写成差的核
`imp.pre-abelian-finite-limits` · 推出 · strong 边 · 根 `../`

`def.pre-abelian-category` 预阿贝尔范畴 + `def.additive-category` 加法范畴 + `def.kernel-cokernel` 核与余核 + `prop.zero-object-final-criterion` 零对象与终对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `prop.limit-construction` 极限的构造 → `prop.pre-abelian-finite-limits` 预阿贝尔范畴的有限极限判据

设范畴满足 `def.pre-abelian-category`。由 `def.additive-category`，它有零对象与二元直和。由 `prop.zero-object-final-criterion` 和 `prop.biproduct-is-product`，前者给出空积，后者给出二元积，逐次取积即可得到任意有限积。对偶地也有有限余积。

对平行箭头 $u,v$，条件 $ux=vx$ 等价于 $(u-v)x=0$。所以按 `def.kernel-cokernel`，$\ker(u-v)$ 就是它们的等化子。对偶地，$\operatorname{coker}(u-v)$ 是余等化子。对有限图应用 `prop.limit-construction` 即得所需极限与余极限。

> 续见 proofs/imp.pre-abelian-finite-limits.2.md
