# 逐项双积保持核与余核
`imp.exact-sequence-subcategory` · 推出 · strong 边 · 根 `../`

`def.kernel-cokernel` 核与余核 + `def.abelian-category` 阿贝尔范畴 + `def.additive-category` 加法范畴 + `prop.biproduct-is-product` 二元积与余积的等价性 → `prop.exact-sequence-subcategory` 正合列构成子范畴

阿贝尔范畴是加法范畴，复合对加法双线性。由二元积与余积的等价性，逐项取直和时可以同时使用两种泛性质。两个交换方块组成的态射可以逐项相加，相容等式仍成立，复合对加法双线性。三类全子范畴因此都继承了预加法结构，也都包含零列。

设 $f_j$ 是 $g_j$ 的核，$j=1,2$。若 $(g_1\oplus g_2)t=0$，则 $t$ 的第 $j$ 个分量被 $g_j$ 杀掉，故唯一地经 $f_j$ 分解。由积的泛性质拼合两处分解，得到 $t$ 经 $f_1\oplus f_2$ 的唯一分解。因此逐项双积保持左正合。对偶地，用余积的泛性质得到逐项双积保持右正合。两者合起来即得短正合的情形。

> 续见 proofs/imp.exact-sequence-subcategory.2.md
