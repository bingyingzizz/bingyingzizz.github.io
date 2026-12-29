# 逐对象自由化后作阿贝尔层化
`imp.free-abelian-sheaf` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 + `def.exact-functor` 正合函子 + `def.abelian-sheaf` 阿贝尔层 + `def.adjoint` 伴随函子 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.projective-object` 投射 / 内射对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性

者是逐点余核的核，这两条泛性质在每个对象上由群的商与像给出，分解的唯一性保证自然性。由阿贝尔层化的正合性，它保余核及有限极限，故得到分解 $A\xrightarrow{p}I\xrightarrow{m}B$，其中 $p$ 满，$m$ 是余核箭头 $q:B\to Q$ 的核。由于 $p$ 满，$q$ 也是 $f$ 的余核。

> 续见 proofs/imp.free-abelian-sheaf.7.md
