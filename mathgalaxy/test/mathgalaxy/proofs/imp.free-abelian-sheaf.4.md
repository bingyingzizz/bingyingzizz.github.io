# 逐对象自由化后作阿贝尔层化
`imp.free-abelian-sheaf` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 + `def.exact-functor` 正合函子 + `def.abelian-sheaf` 阿贝尔层 + `def.adjoint` 伴随函子 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.projective-object` 投射 / 内射对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性

因此右端自然同构于
$$\operatorname{Hom}_{\widehat{\mathcal C}}(iX,iUM)\cong\operatorname{Hom}_{\mathcal T}(X,UM).$$
最后一步用层的含入全忠实。各步对 $X,M$ 自然，故构成所需的伴随。该同构对截面加法也相容，因为群同态的和在基元上的取值正是两取值之和。

> 续见 proofs/imp.free-abelian-sheaf.5.md
