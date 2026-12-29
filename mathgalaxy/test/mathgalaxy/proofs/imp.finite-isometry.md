# 用极化恒等式恢复内积，再由单射得到满射
`imp.finite-isometry` · 推出 · strong 边 · 根 `../`

`prop.linear-isometry-inner-product` 内积空间线性等距的判据 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `cor.linear-full-rank` 秩与单满射判据 → `prop.finite-isometry` 有限维线性等距的判据

由 `prop.linear-isometry-inner-product`，线性保内积等价于线性保范。

由有限维伴随的存在唯一性，$\langle Tx,Ty\rangle=\langle x,T^{\ast}Ty\rangle$。因此保内积等价于每个 $(T^{\ast}T-I)y$ 与所有 $x$ 正交，即 $T^{\ast}T=I$。这给出零核。由秩与单满射判据，像的维数等于 $\dim V$，故 $T$ 可逆，右乘逆得 $T^{\ast}=T^{-1}$。反向把逆代回即得。
