# 用全忠实搬运加法并以伴随构造双积
`imp-link.adjadd-subcatadd` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 + `def.adjoint` 伴随函子 + `def.additive-category` 加法范畴 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `prop.image-kernel-cokernel` 像就是余核的核 + `prop.zero-object-final-criterion` 零对象与终对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.product` 积 / 余积 + `prop.torsion-submodule-quotient` 模去挠子模 → `prop.subcat-additive` 子范畴继承加法与阿贝尔性

**缺少正合性的反例。** 无挠阿贝尔群到 $\mathbf{Ab}$ 的包含函子全忠实。由 `prop.torsion-submodule-quotient`（取底环为 $\mathbb Z$），它有左伴随 $A\mapsto A/A_{\mathrm{tors}}$。可是无挠阿贝尔群范畴不是阿贝尔范畴（$2:\mathbb{Z}\to\mathbb{Z}$ 是单态射且不可逆，若两个到无挠群的同态在偶数上相等，则差同态的值都被二消去，只能为零，所以它

> 续见 proofs/imp-link.adjadd-subcatadd.12.md
