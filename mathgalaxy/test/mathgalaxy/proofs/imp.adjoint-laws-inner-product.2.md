# 由内积恒等式逐项识别伴随算子
`imp.adjoint-laws-inner-product` · 推出 · strong 边 · 根 `../`

`prop.finite-adjoint` 有限维伴随的存在唯一性 + `def.operator-adjoint` 伴随算子 + `def.inner-product` 内积 → `prop.adjoint-laws` 伴随算子的运算律

**复合。** 先把 $R$ 移到第二变元，再把 $T$ 移过去，
$$\langle RTv,z\rangle=\langle Tv,R^{\ast}z\rangle=\langle v,T^{\ast}R^{\ast}z\rangle.$$
这四个等式在涉及零空间时也成立。
