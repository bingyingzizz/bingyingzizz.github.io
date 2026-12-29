# 由双积等式验证泛性质
`imp.biproduct-is-product` · 推出 · strong 边 · 根 `../`

`def.pre-additive-category` 预加法范畴 + `def.product` 积 / 余积 → `prop.biproduct-is-product` 二元积与余积的等价性

**从直和得到积。** 把 $i_1p_1+i_2p_2=1_M$ 左乘 $p_1$、右乘 $i_2$。由复合的双线性和 $p_ki_k=1_{M_k}$ 得 $p_1i_2=p_1i_2+p_1i_2$，故 $p_1i_2=0$。同理 $p_2i_1=0$。

任给 $f_k:X\to M_k$，令 $f=i_1f_1+i_2f_2$，则 $p_kf=f_k$。若 $h$ 也满足这两个条件，则 $h=(i_1p_1+i_2p_2)h=i_1f_1+i_2f_2=f$。这就验证了积的泛性质。

**从积得到直和。** 由积的泛性质，取唯一的 $i_1,i_2$ 使各自在对应分量上的投影是恒等态射，在另一分量上是零态射。于是 $i_1p_1+i_2p_2$ 与 $1_M$ 在两个分量上的投影都相同，故二者相等。

> 续见 proofs/imp.biproduct-is-product.2.md
