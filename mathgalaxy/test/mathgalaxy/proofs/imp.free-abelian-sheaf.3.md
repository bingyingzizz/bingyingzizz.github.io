# 逐对象自由化后作阿贝尔层化
`imp.free-abelian-sheaf` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 + `def.exact-functor` 正合函子 + `def.abelian-sheaf` 阿贝尔层 + `def.adjoint` 伴随函子 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.projective-object` 投射 / 内射对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性

由阿贝尔层化的伴随，得到自然同构
$$\operatorname{Hom}_{\mathrm{Sh}(\mathcal C,\mathbf{Ab})}(aP_X,M)\cong\operatorname{Hom}_{\mathrm{PSh}(\mathcal C,\mathbf{Ab})}(P_X,i_{\mathrm{Ab}}M).$$
逐对象取生成元上的值，反向逐对象线性延拓。由延拓唯一性，相容的集合映射族恰对应相容的群同态族。

> 续见 proofs/imp.free-abelian-sheaf.4.md
