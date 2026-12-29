# K-平坦与 K-内射消解上的复形伴随
`imp.derived-abelian-sheaf-tensor-hom-adjunction` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `def.derived-category` 导出范畴 + `prop.grothendieck-complete` Grothendieck 范畴的完备性 + `def.k-flat-complex` K-平坦复形 + `def.k-injective-complex` K-内射复形 + `prop.complex-tensor-hom-adjunction` 复形张量与 Hom 的伴随 → `prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随

$C^\bullet\otimes Q^\bullet$ 零调，左侧为零，故右侧的内部 Hom 复形也是 K-内射。由 K-内射对象的性质（Stacks §13.31），两侧同伦态射集分别就是对应导出范畴态射集；取 $C^\bullet$ 表示 $K$，则 $C^\bullet\otimes Q^\bullet$ 表示 $K\otimes^{\mathbf L}L$。这些识别与各变量的拟同构及态射相容，故得到所述自然伴随，亦即 Stacks Lemma 21.35.2 的整

> 续见 proofs/imp.derived-abelian-sheaf-tensor-hom-adjunction.7.md
