# 用全忠实搬运加法并以伴随构造双积
`imp-link.adjadd-subcatadd` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 + `def.adjoint` 伴随函子 + `def.additive-category` 加法范畴 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `prop.image-kernel-cokernel` 像就是余核的核 + `prop.zero-object-final-criterion` 零对象与终对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.product` 积 / 余积 + `prop.torsion-submodule-quotient` 模去挠子模 → `prop.subcat-additive` 子范畴继承加法与阿贝尔性

$$\operatorname{Hom}_{\mathcal{C}}(Z,P)\cong\operatorname{Hom}_{\mathcal{D}}(FZ,FX\oplus FY)\cong\operatorname{Hom}_{\mathcal{D}}(FZ,FX)\times\operatorname{Hom}_{\mathcal{D}}(FZ,FY)\cong\operatorname{Hom}_{\mathcal{C}}(Z,X)\times\operatorname{Hom}_{\mathcal{C}}(Z,Y),$$
第一步是伴随，第二步 $\mathcal{D}$ 的双积是积，第三步 $F$ 全忠实。所以 $P$ 是 

> 续见 proofs/imp-link.adjadd-subcatadd.4.md
