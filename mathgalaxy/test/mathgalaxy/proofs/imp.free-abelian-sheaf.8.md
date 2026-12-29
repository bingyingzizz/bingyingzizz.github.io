# 逐对象自由化后作阿贝尔层化
`imp.free-abelian-sheaf` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 + `def.exact-functor` 正合函子 + `def.abelian-sheaf` 阿贝尔层 + `def.adjoint` 伴随函子 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.projective-object` 投射 / 内射对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性

该截面函子按截面逐点相加，故保持同态的和与差。阿贝尔层的有限直和逐对象计算，也是有限积，故 $H$ 保持有限直和。两平行箭头的余等化子是它们的差的余核，故 $H$ 也保持余等化子。因而由 `prop.preserves-products-kernels` 的对偶，$H$ 保有限余极限。反过来，

> 续见 proofs/imp.free-abelian-sheaf.9.md
