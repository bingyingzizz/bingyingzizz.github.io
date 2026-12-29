# 用全忠实搬运加法并以伴随构造双积
`imp-link.adjadd-subcatadd` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 + `def.adjoint` 伴随函子 + `def.additive-category` 加法范畴 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `prop.image-kernel-cokernel` 像就是余核的核 + `prop.zero-object-final-criterion` 零对象与终对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.product` 积 / 余积 + `prop.torsion-submodule-quotient` 模去挠子模 → `prop.subcat-additive` 子范畴继承加法与阿贝尔性

用泛性质构造。记 $q=\operatorname{coker}(\ker u)$，$m=\ker(\operatorname{coker}u)$。先由余核得到 $u=bq$。因 $(\operatorname{coker}u)bq=0$ 且 $q$ 满，$b$ 唯一地经 $m$ 分解，故有唯一 $d$ 满足 $mdq=u$。由 $F$ 保持核和余核，$F(d)$ 正是目标范畴中上式给出的典范同构。由全忠实性中的满性可把目标中的逆提升为源范畴的态射，再用忠实性验证两种复合均

> 续见 proofs/imp-link.adjadd-subcatadd.8.md
