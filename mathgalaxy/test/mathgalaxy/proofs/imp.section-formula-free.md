# Stonean 自由生成元投射 $\implies$ 普通导出 Hom 是截面
`imp.section-formula-free` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.ext-is-rhom` Ext 就是导出 Hom → `prop.rhom-zs-sections` Stonean 空间上自由模的导出 Hom

设 $S$ Stonean。由 `lem.stonean-projective`，$\mathbb{Z}[S]$ 是凝聚态阿贝尔群范畴中的投射对象。

因此普通 Hom 函子 $\operatorname{Hom}_{\mathrm{CondAb}}(\mathbb{Z}[S],-)$ 正合，普通（Ab 值）导出 Hom 由普通 Hom 直接计算：

$\operatorname{RHom}^{\mathrm{ord}}_{\mathrm{CondAb}}(\mathbb{Z}[S],N)\simeq\operatorname{Hom}_{\mathrm{CondAb}}(\mathbb{Z}[S],N)[0]\simeq N(S)[0].$

> 续见 proofs/imp.section-formula-free.2.md
