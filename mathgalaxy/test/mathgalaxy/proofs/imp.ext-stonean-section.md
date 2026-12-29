# 在内射消解上逐项使用张量与内 Hom 的伴随
`imp.ext-stonean-section` · 推出 · strong 边 · 根 `../`

`lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.ext-is-rhom` Ext 就是导出 Hom + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `lem.ext-stonean-section` Stonean 上 Ext 的截面公式

凝聚态阿贝尔群构成 Grothendieck 范畴，有足够多内射对象。取内射消解 $N\to I^\bullet$。由 Stonean 空间的投射性结论，$\mathbb{Z}[S]$ 是投射对象。由自由阿贝尔层的伴随，截面函子就是 $\operatorname{Hom}_{\mathbb Z}(\mathbb{Z}[S],-)$，因而正合。

> 续见 proofs/imp.ext-stonean-section.2.md
