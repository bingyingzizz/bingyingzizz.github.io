# 用全忠实搬运加法并以伴随构造双积
`imp-link.adjadd-subcatadd` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 + `def.adjoint` 伴随函子 + `def.additive-category` 加法范畴 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `prop.image-kernel-cokernel` 像就是余核的核 + `prop.zero-object-final-criterion` 零对象与终对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.product` 积 / 余积 + `prop.torsion-submodule-quotient` 模去挠子模 → `prop.subcat-additive` 子范畴继承加法与阿贝尔性

**仅忠实的反例。** 取对象为群同态 $p:A\to\mathbb Z$，其中 $A$ 是阿贝尔群，态射 $h:p\to p'$ 满足 $p'h=p$。遗忘函子 $p\mapsto A$ 忠实但不满，例如 $p=1_{\mathbb Z}$ 时零同态不保持 $p$。它有右伴随 $B\mapsto(B\times\mathbb Z\to\mathbb Z)$，因为到这个投影的态射恰为 $(h,p)$，其中 $h:A\to B$ 任意。这一对应自然。源范畴的始对象 $0\to\mathbb Z$ 与终对象 

> 续见 proofs/imp-link.adjadd-subcatadd.10.md
