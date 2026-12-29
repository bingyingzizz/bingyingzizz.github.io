# 逐对象自由化后作阿贝尔层化
`imp.free-abelian-sheaf` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 + `def.exact-functor` 正合函子 + `def.abelian-sheaf` 阿贝尔层 + `def.adjoint` 伴随函子 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.projective-object` 投射 / 内射对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性

记阿贝尔群值截面函子为 $H:\mathcal T(\mathbf{Ab})\to\mathbf{Ab}$。由 `prop.representable-preserves-limits`，它保持有限极限，因为阿贝尔群的极限在底集上计算。先对任一态射 $f:A\to B$，将它逐对象分解成到像的满射和像的包含，再施行阿贝尔层化。前者是逐点核的余核，后

> 续见 proofs/imp.free-abelian-sheaf.6.md
